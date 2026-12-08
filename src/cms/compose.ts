import type { MediaItem, MediaKind, ServerSlot, ServerUpload, SlotDef, VideoClip } from "./types";

const EMPTY: ServerSlot = { uploads: [], order: [], hidden: [] };

/** Uploads are named by their detected type, so the extension tells us the kind. */
export function kindOf(url: string): MediaKind {
  return /\.(mp4|m4v|webm)$/i.test(url) ? "video" : "image";
}

function uploadItem(u: ServerUpload): MediaItem {
  const kind = kindOf(u.url);
  const item: MediaItem = { id: u.id, url: u.url, kind, source: "uploaded", name: u.name, size: u.size };
  if (kind === "video") {
    if (/\.webm$/i.test(u.url)) item.webm = u.url;
    else item.mp4 = u.url;
  }
  return item;
}

function staticItems(def: Extract<SlotDef, { type: "list" | "video" }>): MediaItem[] {
  if (def.type === "video") {
    const { webm, mp4 } = def.fallback;
    const url = mp4 ?? webm;
    return url ? [{ id: "static_default", url, kind: "video", source: "static", name: "Original video", webm, mp4 }] : [];
  }
  return def.fallback.map((f) => ({ id: `static_${f.key}`, url: f.url, kind: kindOf(f.url), source: "static", name: f.key }));
}

/**
 * Build the ordered items for a gallery ("list") or background-video ("video") slot:
 * bundled originals (minus hidden ones) + uploads, sorted by the saved order.
 * Items missing from the saved order are appended (bundled first, then uploads oldest-first).
 */
export function composeList(def: Extract<SlotDef, { type: "list" | "video" }>, server?: ServerSlot): MediaItem[] {
  const s = server ?? EMPTY;
  const hidden = new Set(s.hidden ?? []);
  const all = [...staticItems(def).filter((m) => !hidden.has(m.id)), ...(s.uploads ?? []).map(uploadItem)];
  const order = s.order ?? [];
  if (!order.length) return all;
  const rank = new Map(order.map((id, i) => [id, i]));
  const inOrder = all.filter((m) => rank.has(m.id)).sort((a, b) => rank.get(a.id)! - rank.get(b.id)!);
  const rest = all.filter((m) => !rank.has(m.id));
  return [...inOrder, ...rest];
}

/** Bundled originals of a list/video slot, including hidden ones (for the admin's "restore"). */
export function allStatics(def: Extract<SlotDef, { type: "list" | "video" }>): MediaItem[] {
  return staticItems(def);
}

/** The clips a background-video slot plays, in order. */
export function composeClips(def: Extract<SlotDef, { type: "video" }>, server?: ServerSlot): VideoClip[] {
  return composeList(def, server).map((m) => ({ key: m.id, webm: m.webm, mp4: m.mp4 }));
}

/** The newest upload for a single slot, if any. */
export function latestUpload(server?: ServerSlot) {
  const ups = server?.uploads ?? [];
  return ups.length ? ups[ups.length - 1] : undefined;
}

export function composeSingle(def: Extract<SlotDef, { type: "single" }>, server?: ServerSlot): MediaItem {
  const up = latestUpload(server);
  if (up) return { id: up.id, url: up.url, kind: "image", source: "uploaded", name: up.name, size: up.size };
  return { id: "static_default", url: def.fallback, kind: "image", source: "static", name: "Original" };
}
