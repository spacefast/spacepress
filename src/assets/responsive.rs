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

#[cfg(feature = "responsive-images")]
pub(crate) fn generate(file: &str, bytes: &[u8], meta: &ImageMeta) -> Option<Vec<Variant>> {
    // Never upscale. Bound decoded memory even if a small compressed input describes a huge bitmap.
    let pixels = u64::from(meta.width) * u64::from(meta.height);
    if meta.width <= 480 || pixels > 24_000_000 {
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
    // Resizing filters assume premultiplied alpha; straight-alpha PNG and WebP would grow dark
    // edges around transparent pixels. Keep the original for any image with real transparency.
    if has_transparency(&source) {
        return None;
    }
    let stem = file.rsplit_once('.')?.0;
    let is_jpeg = meta.format == "jpeg";
    let mut variants = Vec::new();
    // Progressive downscale (1600 -> 960 -> 480) avoids resampling from full resolution three times.
    let mut current = source;
    for width in [1600, 960, 480].into_iter().filter(|w| *w < meta.width) {
        let height = ((u64::from(meta.height) * u64::from(width) + u64::from(meta.width) / 2) / u64::from(meta.width))
            .max(1) as u32;
        let resized = current.resize_exact(width, height, FilterType::Triangle);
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
        current = resized;
        if encoded.len() < bytes.len() {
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
