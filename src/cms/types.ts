/** A bundled image that ships with the site build (can be hidden, never deleted). */
export type StaticItem = { key: string; url: string };

type SlotBase = {
  /** Admin grouping (usually the page name). */
  group: string;
  label: string;
  /** Shown under the label in the admin, e.g. recommended size. */
  hint?: string;
  /**
   * Content path of this photo's display options (color, size, cropping, description),
   * e.g. "home.photos.podcast". The admin shows those options right under the photo.
   */
  settings?: string;
};

export type SlotDef =
  | (SlotBase & { type: "single"; fallback: string })
  | (SlotBase & { type: "list"; fallback: StaticItem[] })
  | (SlotBase & { type: "video"; fallback: { webm?: string; mp4?: string } });

export type SlotType = SlotDef["type"];

/** What get-site-data.php returns for each slot. */
export type ServerUpload = {
  id: string; // "uploaded_<filename>"
  name: string;
  url: string; // "/uploads/<slot>/<filename>"
  size: number;
  modified: number;
};

export type ServerSlot = {
  uploads: ServerUpload[]; // oldest first
  order: string[];
  hidden: string[];
};

export type SiteDataPayload = {
  success: boolean;
  content: unknown;
  media: Record<string, ServerSlot>;
};

export type MediaKind = "image" | "video";

/** One resolved item in a list/single/video slot (used by both site and admin). */
export type MediaItem = {
  id: string;
  /** Preview / playback URL (for a bundled video: the mp4 if there is one, else the webm). */
  url: string;
  kind: MediaKind;
  source: "uploaded" | "static";
  name: string;
  size?: number;
  /** Video sources. A bundled video can ship in both formats; an upload is one or the other. */
  webm?: string;
  mp4?: string;
};

/** One playable clip for a <video> element. */
export type VideoClip = { key: string; webm?: string; mp4?: string };
