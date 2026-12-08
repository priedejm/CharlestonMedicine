/**
 * Per-photo display options (color, size, cropping, description). The admin shows
 * them right under each photo (see admin/PhotoSettings.tsx).
 * Defaults in src/content/defaults.ts match how each photo looked before the
 * options existed, so nothing changes on the site until the client changes it.
 *
 * Shared between both sites (src/cms is kept identical); each site only uses
 * the options that make sense for its photos.
 */
export type PhotoOpts = {
  /** Dr. Rodney: true = show in color; false = black & white (the site's original look). */
  color?: boolean;
  /**
   * Charleston: true = black & white; false = color (the original look). Stored this
   * way round so a saved list item that predates the option (blank = false) stays in color.
   */
  blackAndWhite?: boolean;
  /** true = show the whole photo (no cropping); false = crop to fill the frame. */
  showWholePhoto: boolean;
  /** Which part to keep when cropped. */
  focus: string;
  /** How much of its space the photo takes up ("" counts as full). */
  size: string;
  /** Description read by screen readers. */
  alt: string;
};

export type PhotoSize = "small" | "medium" | "large" | "full";

/** Dropdown options for a `size` field (see `choices` in src/content/labels.ts). */
export const SIZE_CHOICES = [
  { value: "small", label: "Small" },
  { value: "medium", label: "Medium" },
  { value: "large", label: "Large" },
  { value: "full", label: "Full size" },
];

/** Dropdown options for a `focus` field. */
export const FOCUS_CHOICES = [
  { value: "center", label: "Middle" },
  { value: "top", label: "Top" },
  { value: "bottom", label: "Bottom" },
];

// Full class names so Tailwind can see them.
const FOCUS: Record<string, string> = {
  center: "object-center",
  top: "object-top",
  bottom: "object-bottom",
};

/** Width of a photo (or its frame) within the space it sits in, centered. Phones get a bit more room. */
const WIDTH: Record<string, string> = {
  full: "w-full",
  large: "mx-auto w-full sm:w-5/6",
  medium: "mx-auto w-5/6 sm:w-2/3",
  small: "mx-auto w-2/3 sm:w-1/2",
};

export function photoWidth(size: string | undefined): string {
  return WIDTH[size || "full"] ?? WIDTH.full;
}

/** Height of a full-width photo strip. "large" is the original 60% of the screen. */
const STRIP: Record<string, string> = {
  small: "h-[30vh]",
  medium: "h-[45vh]",
  large: "h-[60vh]",
  full: "h-[85vh]",
};

export function stripHeight(size: string | undefined): string {
  return STRIP[size || "large"] ?? STRIP.large;
}

/** Dropdown options for a strip's `size` field (it changes height, not width). */
export const STRIP_SIZE_CHOICES = [
  { value: "small", label: "Short" },
  { value: "medium", label: "Medium" },
  { value: "large", label: "Tall (original)" },
  { value: "full", label: "Very tall" },
];

/** Either way of storing the color option. */
export function isBlackAndWhite(o: Partial<Pick<PhotoOpts, "color" | "blackAndWhite">>): boolean {
  return o.blackAndWhite === true || o.color === false;
}

/** "grayscale" when the photo is set to black & white (for images that size themselves, e.g. w-full h-auto). */
export function toneClass(o: Partial<Pick<PhotoOpts, "color" | "blackAndWhite">>): string {
  return isBlackAndWhite(o) ? "grayscale" : "";
}

export function focusClass(focus: string | undefined): string {
  return FOCUS[focus ?? "center"] ?? "object-center";
}

/** Classes for an <img> that fills its frame. `extra` adds layout classes (e.g. "absolute inset-0"). */
export function photoClass(
  o: Partial<Pick<PhotoOpts, "color" | "blackAndWhite" | "showWholePhoto" | "focus">>,
  extra = "h-full w-full",
): string {
  return [extra, isBlackAndWhite(o) ? "grayscale" : "", o.showWholePhoto ? "object-contain" : `object-cover ${focusClass(o.focus)}`]
    .filter(Boolean)
    .join(" ");
}
