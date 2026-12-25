/** @jsxImportSource react */
// Browser stand-ins for @next/third-parties/google. Yours to edit or replace.
import { useEffect } from "react";
import type { CSSProperties } from "react";

type Layer = Window & { dataLayer?: unknown[]; [name: string]: unknown };
const layer = (name = "dataLayer") => ((window as unknown as Layer)[name] ??= []) as unknown[];
function load(src: string, id: string) {
  if (document.getElementById(id)) return;
  const tag = document.createElement("script");
  tag.id = id; tag.src = src; tag.async = true;
  document.head.append(tag);
}
function gtag(..._args: unknown[]) { layer().push(arguments); }

export function GoogleAnalytics({ gaId, debugMode, dataLayerName = "dataLayer" }: { gaId?: string; debugMode?: boolean; dataLayerName?: string; nonce?: string }) {
  useEffect(() => {
    if (!gaId) return;
    layer(dataLayerName);
    gtag("js", new Date());
    gtag("config", gaId, debugMode ? { debug_mode: true } : {});
    load(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`, "google-analytics");
  }, [gaId]);
  return null;
}
export const sendGAEvent = (...args: unknown[]) => gtag(...args);
export function GoogleTagManager({ gtmId, dataLayer, dataLayerName = "dataLayer", auth, preview }: { gtmId?: string; dataLayer?: Record<string, unknown>; dataLayerName?: string; auth?: string; preview?: string; nonce?: string }) {
  useEffect(() => {
    if (!gtmId) return;
    if (dataLayer) layer(dataLayerName).push(dataLayer);
    layer(dataLayerName).push({ "gtm.start": Date.now(), event: "gtm.js" });
    const query = new URLSearchParams({ id: gtmId, ...(dataLayerName !== "dataLayer" ? { l: dataLayerName } : {}), ...(auth ? { gtm_auth: auth } : {}), ...(preview ? { gtm_preview: preview, gtm_cookies_win: "x" } : {}) });
    load(`https://www.googletagmanager.com/gtm.js?${query}`, "google-tag-manager");
  }, [gtmId]);
  return null;
}
export const sendGTMEvent = (data: Record<string, unknown>, name?: string) => { layer(name).push(data); };

const size = (value: number | string | undefined, other: string) => value === undefined ? other : typeof value === "number" || /^\d+$/.test(value) ? `${value}px` : value;
type Frame = { width?: number | string; height?: number | string; style?: string | CSSProperties };
export function GoogleMapsEmbed({ apiKey, mode, width, height, style: _style, allowfullscreen, loading = "lazy", ...query }: Frame & { apiKey?: string; mode: string; allowfullscreen?: boolean; loading?: "lazy" | "eager"; [name: string]: unknown }) {
  const search = new URLSearchParams({ key: apiKey ?? "", ...Object.fromEntries(Object.entries(query).filter(([, value]) => value != null).map(([name, value]) => [name, String(value)])) });
  return <iframe title="Map" src={`https://www.google.com/maps/embed/v1/${mode}?${search}`} width={width} height={height} style={{ border: 0 }} loading={loading} allowFullScreen={allowfullscreen !== false} referrerPolicy="no-referrer-when-downgrade" />;
}
export function YouTubeEmbed({ videoid, width, height, params = "", playlabel = "Play" }: Frame & { videoid: string; params?: string; playlabel?: string; [name: string]: unknown }) {
  return <iframe title={playlabel} src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoid)}?${params}`} loading="lazy" allowFullScreen allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" style={{ border: 0, aspectRatio: "16 / 9", width: size(width, "100%"), maxWidth: 720, height: height === undefined ? undefined : size(height, "auto") }} />;
}
