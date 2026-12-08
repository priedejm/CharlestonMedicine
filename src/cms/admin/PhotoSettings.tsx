import { Input } from "@/components/ui/input";
import { isPlainObject } from "../merge";
import { normPath, type Path } from "../labels-core";
import { FOCUS_CHOICES, SIZE_CHOICES, focusClass, isBlackAndWhite } from "../photo";
import type { EditorCtx } from "./FieldEditor";

type Obj = Record<string, unknown>;
type Choice = { value: string; label: string };

/** Keys that change how a photo looks. An object with any of them gets the photo settings panel. */
const LOOK_KEYS = ["color", "blackAndWhite", "size", "showWholePhoto", "focus"];
/** Keys the panel edits (the look keys plus the description). */
export const PHOTO_SETTING_KEYS = [...LOOK_KEYS, "alt"];

export function isPhotoSettings(v: unknown): v is Obj {
  return isPlainObject(v) && LOOK_KEYS.some((k) => k in v);
}

/** The photo options at `path` plus how to change them (a slot's photo, or a photo inside a text record). */
export type PhotoBinding = {
  path: Path;
  value: Obj;
  onChange: (v: Obj) => void;
  ctx: EditorCtx;
  /** Changed but not saved yet. */
  unsaved?: boolean;
};

function Segmented({ label, value, options, onChange }: { label: string; value: string; options: Choice[]; onChange: (v: string) => void }) {
  return (
    <div role="radiogroup" aria-label={label} className="inline-flex max-w-full flex-wrap gap-0.5 rounded-lg border border-navy/15 bg-white p-0.5">
      {options.map((o) => {
        const on = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onChange(o.value)}
            className={`rounded-md px-3 py-1.5 text-sm transition-colors ${
              on ? "bg-[color:var(--cms-accent)] text-white shadow-sm" : "text-navy/70 hover:bg-navy/5 hover:text-navy"
            }`}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

function Row({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-1.5 sm:grid-cols-[7.5rem_minmax(0,1fr)] sm:items-start">
      <span className="pt-1.5 text-sm font-medium text-navy">{label}</span>
      <div className="min-w-0">
        {children}
        {hint && <p className="mt-1 text-xs text-navy/55">{hint}</p>}
      </div>
    </div>
  );
}

/**
 * Color / size / cropping / description for one photo, as simple buttons with a live
 * preview. Only shows the options this photo has (each site's defaults decide that).
 */
export function PhotoSettings({ path, value, onChange, ctx, previewUrl }: Omit<PhotoBinding, "unsaved"> & { previewUrl?: string }) {
  const has = (k: string) => k in value;
  const set = (k: string, v: unknown) => onChange({ ...value, [k]: v });
  const full = (k: string) => normPath([...path, k]);
  const cfg = ctx.cfg;

  const bw = isBlackAndWhite(value);
  const setBw = (b: boolean) => (has("blackAndWhite") ? set("blackAndWhite", b) : set("color", !b));
  const whole = value.showWholePhoto === true;
  const focus = typeof value.focus === "string" && value.focus ? value.focus : "center";
  const customSizes = cfg.choices?.[full("size")];
  const sizeChoices = customSizes ?? SIZE_CHOICES;
  // A blank size renders as full width (see photoWidth).
  const size = typeof value.size === "string" && value.size ? value.size : customSizes ? "" : "full";

  return (
    <div className="flex flex-col gap-5 sm:flex-row">
      {previewUrl && (
        <div className="shrink-0">
          <div className="aspect-[4/3] w-full overflow-hidden rounded-lg border border-navy/15 bg-[#e9edf2] sm:w-44">
            <img
              src={previewUrl}
              alt=""
              className={`size-full ${bw ? "grayscale" : ""} ${whole ? "object-contain" : `object-cover ${focusClass(focus)}`}`}
            />
          </div>
          <p className="mt-1.5 text-center text-[11px] text-navy/45">Preview</p>
        </div>
      )}
      <div className="min-w-0 flex-1 space-y-4">
        {(has("color") || has("blackAndWhite")) && (
          <Row label="Color">
            <Segmented
              label="Color"
              value={bw ? "bw" : "color"}
              options={[
                { value: "color", label: "Color" },
                { value: "bw", label: "Black & white" },
              ]}
              onChange={(v) => setBw(v === "bw")}
            />
          </Row>
        )}
        {has("size") && (
          <Row label={cfg.fields[full("size")] ?? "Size"} hint={cfg.hints?.[full("size")]}>
            <Segmented label="Size" value={size} options={sizeChoices} onChange={(v) => set("size", v)} />
          </Row>
        )}
        {has("showWholePhoto") && (
          <Row
            label="Fit"
            hint={whole ? "The whole photo shows, with blank space around it if its shape doesn't match the frame." : undefined}
          >
            <Segmented
              label="Fit"
              value={whole ? "whole" : "fill"}
              options={[
                { value: "fill", label: "Fill the frame" },
                { value: "whole", label: "Show whole photo" },
              ]}
              onChange={(v) => set("showWholePhoto", v === "whole")}
            />
          </Row>
        )}
        {has("focus") && !whole && (
          <Row label="Keep in view" hint="If the edges get trimmed to fit, this part of the photo stays visible.">
            <Segmented label="Keep in view" value={focus} options={cfg.choices?.[full("focus")] ?? FOCUS_CHOICES} onChange={(v) => set("focus", v)} />
          </Row>
        )}
        {has("alt") && (
          <Row label="Description" hint="Describes the photo for people using screen readers, and for Google.">
            <Input value={typeof value.alt === "string" ? value.alt : ""} onChange={(e) => set("alt", e.target.value)} className="bg-white" />
          </Row>
        )}
      </div>
    </div>
  );
}

/** The settings panel as it sits under a photo in the admin, with its "press Save" note. */
export function PhotoSettingsBlock({ binding, previewUrl, title = "How it looks on the site" }: { binding: PhotoBinding; previewUrl?: string; title?: string }) {
  return (
    <div className="mt-5 rounded-xl border border-navy/10 bg-[#f7f8fa] p-4">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-navy/60">{title}</p>
        <p className={`text-xs ${binding.unsaved ? "font-medium text-[color:var(--cms-accent)]" : "text-navy/45"}`}>
          {binding.unsaved ? "Unsaved - press Save changes to publish" : "Press Save changes after changing these"}
        </p>
      </div>
      <PhotoSettings {...binding} previewUrl={previewUrl} />
    </div>
  );
}
