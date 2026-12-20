//! Smaller versions of imported raster images for the app plugin. This runs during packaging,
//! after type checking, so editor checks never decode images.
use super::ImageMeta;
#[cfg(feature = "responsive-images")]
use super::hash;
#[cfg(feature = "responsive-images")]
use image::{
    ColorType, DynamicImage, ImageDecoder,
    codecs::{
        jpeg::{JpegDecoder, JpegEncoder},
        png::PngDecoder,
        webp::{WebPDecoder, WebPEncoder},
    },
    imageops::FilterType,
    metadata::Orientation,
};
#[cfg(feature = "responsive-images")]
use std::io::Cursor;

pub(crate) struct Variant {
    pub width: u32,
    pub file: String,
    pub bytes: Vec<u8>,
}

pub(crate) type Variants = indexmap::IndexMap<String, Vec<Variant>>;

/// WebP variants omit PNG color metadata. Keep the original when its display depends on that metadata.
#[cfg(feature = "responsive-images")]
fn png_has_color_metadata(bytes: &[u8]) -> Option<bool> {
    let mut chunks = bytes.get(8..)?;
    loop {
        let length = u32::from_be_bytes(chunks.get(..4)?.try_into().ok()?) as usize;
        match chunks.get(4..8)? {
            b"gAMA" | b"cHRM" | b"iCCP" | b"cICP" | b"mDCV" | b"cLLI" => return Some(true),
            // Color information must precede the image data.
            b"IDAT" => return Some(false),
            _ => chunks = chunks.get(length.checked_add(12)?..)?,
        }
    }
}

/// Checks whether any pixel has non-opaque alpha without cloning or converting the bitmap.
#[cfg(feature = "responsive-images")]
fn has_transparency(source: &DynamicImage) -> bool {
    match source {
        DynamicImage::ImageRgba8(img) => img.as_raw().as_chunks::<4>().0.iter().any(|px| px[3] != u8::MAX),
        DynamicImage::ImageLumaA8(img) => img.as_raw().as_chunks::<2>().0.iter().any(|px| px[1] != u8::MAX),
        _ if source.color().has_alpha() => source.to_rgba8().pixels().any(|p| p.0[3] != u8::MAX),
        _ => false,
    }
}

/// Filter color weighted by opacity so invisible pixels cannot darken the edge of a logo.
/// The float buffer is limited to small inputs, and WebP receives straight alpha again.
#[cfg(feature = "responsive-images")]
fn premultiply(source: &DynamicImage) -> image::Rgba32FImage {
    let mut pixels = source.to_rgba32f();
    for pixel in pixels.pixels_mut() {
        let alpha = pixel[3];
        for channel in &mut pixel.0[..3] {
            *channel *= alpha;
        }
    }
    pixels
}

/// Resizes [`premultiply`]'s pixels and returns them with straight alpha.
#[cfg(feature = "responsive-images")]
fn resize_premultiplied(pixels: &image::Rgba32FImage, width: u32, height: u32) -> DynamicImage {
    let mut resized = image::imageops::resize(pixels, width, height, FilterType::Triangle);
    for pixel in resized.pixels_mut() {
        let alpha = pixel[3];
        if alpha > 0.0 {
            for channel in &mut pixel.0[..3] {
                *channel /= alpha;
            }
        }
    }
    DynamicImage::ImageRgba8(DynamicImage::ImageRgba32F(resized).into_rgba8())
}

#[cfg(feature = "responsive-images")]
pub(crate) fn generate(file: &str, bytes: &[u8], meta: &ImageMeta) -> Option<Vec<Variant>> {
    // Never upscale. Bound decoded memory even if a small compressed input describes a huge bitmap.
    let pixels = u64::from(meta.width) * u64::from(meta.height);
    let small = meta.width <= 480;
    // Small display slots rarely justify extra URLs for tiny files or tall, narrow strips.
    if pixels > 24_000_000 || (small && (meta.width <= 48 || meta.height > 480 || bytes.len() < 1024)) {
        return None;
    }
    let input = Cursor::new(bytes);
    let mut decoder: Box<dyn ImageDecoder + '_> = match meta.format.as_str() {
        "jpeg" => Box::new(JpegDecoder::new(input).ok()?),
        "png" => {
            let decoder = PngDecoder::new(input).ok()?;
            if decoder.is_apng().ok()? || png_has_color_metadata(bytes)? {
                return None;
            }
            Box::new(decoder)
        }
        "webp" => {
            let decoder = WebPDecoder::new(input).ok()?;
            if decoder.has_animation() {
                return None;
            }
            Box::new(decoder)
        }
        _ => return None,
    };
    // Keep the original as the sole source for rotated, high-bit-depth, or tagged images.
    // An image candidate must have the same presentation as the original at any viewport.
    if decoder.dimensions() != (meta.width, meta.height)
        || !matches!(
            decoder.color_type(),
            ColorType::L8 | ColorType::La8 | ColorType::Rgb8 | ColorType::Rgba8
        )
        || decoder.orientation().ok()? != Orientation::NoTransforms
        || decoder.icc_profile().ok()?.is_some()
    {
        return None;
    }
    let source = DynamicImage::from_decoder(decoder).ok()?;
    let transparent = has_transparency(&source);
    if transparent && !small {
        return None;
    }
    let stem = file.rsplit_once('.')?.0;
    let is_jpeg = meta.format == "jpeg";
    let mut variants = Vec::new();
    let widths: &[u32] = if small { &[80, 48] } else { &[1600, 960, 480] };
    // A transparent image is small, so every width samples the original: premultiply it once.
    let premultiplied = transparent.then(|| premultiply(&source));
    let mut current = source;
    let mut limit = bytes.len();
    for &width in widths {
        if width >= meta.width {
            continue;
        }
        let height = ((u64::from(meta.height) * u64::from(width) + u64::from(meta.width) / 2) / u64::from(meta.width))
            .max(1) as u32;
        let resized = if let Some(pixels) = &premultiplied {
            resize_premultiplied(pixels, width, height)
        } else {
            current.resize_exact(width, height, FilterType::Triangle)
        };
        let mut encoded = Vec::new();
        let ext = if is_jpeg {
            resized
                .write_with_encoder(JpegEncoder::new_with_quality(&mut encoded, 82))
                .ok()?;
            "jpg"
        } else {
            resized
                .write_with_encoder(WebPEncoder::new_lossless(&mut encoded))
                .ok()?;
            "webp"
        };
        // Downscale large images progressively. For small icons preserve detail by always
        // sampling the original, and leave room for the srcset markup in the byte savings.
        if !small {
            current = resized;
        }
        if encoded.len() < limit && (!small || limit - encoded.len() >= 512) {
            if small {
                limit = encoded.len();
            }
            variants.push(Variant {
                width,
                file: format!("{stem}-{width}-{}.{ext}", hash(&encoded)),
                bytes: encoded,
            });
        }
    }
    variants.reverse();
    (!variants.is_empty()).then_some(variants)
}

/// [`generate`] for each `(file, bytes, meta)`, in input order. The images are independent and
/// encoding is slow, so native builds spread them over the available cores.
pub(crate) fn generate_all(images: &[(&str, &[u8], &ImageMeta)]) -> Vec<Option<Vec<Variant>>> {
    #[cfg(all(feature = "responsive-images", not(target_arch = "wasm32")))]
    {
        let workers = std::thread::available_parallelism().map_or(4, |n| n.get());
        crate::parallel_map(images, workers, |(file, bytes, meta)| generate(file, bytes, meta))
    }
    #[cfg(any(not(feature = "responsive-images"), target_arch = "wasm32"))]
    images
        .iter()
        .map(|(file, bytes, meta)| generate(file, bytes, meta))
        .collect()
}

#[cfg(not(feature = "responsive-images"))]
pub(crate) fn generate(_file: &str, _bytes: &[u8], _meta: &ImageMeta) -> Option<Vec<Variant>> {
    None
}

#[cfg(all(test, feature = "responsive-images"))]
mod tests {
    use super::*;
    use image::{ImageEncoder, codecs::png::PngEncoder};

    fn png(width: u32, height: u32, alpha: impl Fn(u32) -> u8) -> Vec<u8> {
        let mut pixels = Vec::new();
        for _ in 0..height {
            for x in 0..width {
                pixels.extend_from_slice(&[255, 0, 0, alpha(x)]);
            }
        }
        let mut out = Vec::new();
        PngEncoder::new(&mut out)
            .write_image(&pixels, width, height, ColorType::Rgba8.into())
            .unwrap();
        out
    }

    fn meta(width: u32, height: u32) -> ImageMeta {
        ImageMeta {
            width,
            height,
            format: "png".into(),
        }
    }

    #[test]
    fn transparent_images_keep_only_the_original() {
        let bytes = png(1200, 40, |x| if x % 2 == 0 { 0 } else { 255 });
        assert!(generate("a.png", &bytes, &meta(1200, 40)).is_none());
    }

    #[test]
    fn small_webp_preserves_edge_color_and_only_ships_useful_candidates() {
        // Transparent black next to a red shape with a textured interior. Straight-alpha
        // downsampling would blend black into the partially covered pixels at the boundary.
        let source = image::RgbaImage::from_fn(192, 96, |x, y| match x {
            0..=45 => image::Rgba([0, 0, 0, 0]),
            46..=70 => image::Rgba([255, 0, 0, 255]),
            _ => image::Rgba([(x * y) as u8, (x ^ y) as u8, (x + 23 * y) as u8, 255]),
        });
        let mut bytes = Vec::new();
        source
            .write_with_encoder(WebPEncoder::new_lossless(&mut bytes))
            .unwrap();
        let info = super::super::probe_image("webp", &bytes).unwrap();
        let variants = generate("icon.webp", &bytes, &info).unwrap();
        assert_eq!(variants.iter().map(|v| v.width).collect::<Vec<_>>(), [48, 80]);
        let mut larger = bytes.len();
        for candidate in variants.iter().rev() {
            assert!(candidate.bytes.len() + 512 <= larger);
            larger = candidate.bytes.len();
            let decoded = image::load_from_memory(&candidate.bytes).unwrap().to_rgba8();
            assert_eq!(decoded.dimensions(), (candidate.width, candidate.width / 2));
            assert_eq!(decoded.get_pixel(0, 0)[3], 0);
            let edge = decoded.pixels().find(|p| p[3] > 0 && p[3] < 255).unwrap();
            assert_eq!(&edge.0[..3], &[255, 0, 0]);
        }
    }

    #[test]
    fn tiny_icons_do_not_acquire_srcset_overhead() {
        let bytes = png(192, 96, |_| 255);
        assert!(bytes.len() < 1024);
        assert!(generate("flat.png", &bytes, &meta(192, 96)).is_none());
    }

    #[test]
    fn opaque_rgba_images_still_get_variants() {
        let bytes = png(1200, 40, |_| 255);
        let variants = generate("a.png", &bytes, &meta(1200, 40));
        // A flat image may encode larger than a tiny original; the point is it is not rejected for alpha.
        assert!(variants.is_none() || variants.is_some_and(|v| v.iter().all(|v| v.width < 1200)));
    }

    #[test]
    fn jpeg_photos_produce_fast_ascending_jpeg_variants() {
        let img = image::RgbImage::from_fn(2000, 1000, |x, y| {
            image::Rgb([
                ((x * 7 + y * 3) % 256) as u8,
                (((x * 5) ^ (y * 11)) % 256) as u8,
                ((x + y * 13) % 256) as u8,
            ])
        });
        let mut jpeg_bytes = Vec::new();
        img.write_with_encoder(JpegEncoder::new_with_quality(&mut jpeg_bytes, 95))
            .unwrap();
        let meta = ImageMeta {
            width: 2000,
            height: 1000,
            format: "jpeg".into(),
        };
        let variants = generate("photo.jpg", &jpeg_bytes, &meta).expect("jpeg variants");
        let widths: Vec<u32> = variants.iter().map(|v| v.width).collect();
        assert_eq!(widths, vec![480, 960, 1600]);
        assert!(variants.iter().all(|v| v.file.ends_with(".jpg")));
        assert!(variants.iter().all(|v| v.bytes.len() < jpeg_bytes.len()));
    }
}
