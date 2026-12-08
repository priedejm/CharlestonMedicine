import { useEffect, useRef, useState } from "react";
import type { VideoClip } from "./types";

/**
 * Muted background video that plays a list of clips one after another and
 * then starts over. A single clip simply loops. A clip that fails to load is
 * skipped. Keyed on the clip so changing the list in the admin reloads cleanly.
 */
export function ClipPlayer({ clips, className, label }: { clips: VideoClip[]; className?: string; label?: string }) {
  const [index, setIndex] = useState(0);
  const failed = useRef(0);
  const ref = useRef<HTMLVideoElement | null>(null);
  const signature = clips.map((c) => c.key).join("|");

  // A different set of clips starts again from the first one.
  useEffect(() => {
    setIndex(0);
    failed.current = 0;
  }, [signature]);

  const clip = clips[index] ?? clips[0];
  const many = clips.length > 1;

  // Some browsers ignore the muted attribute from React; force it so autoplay is allowed.
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    v.setAttribute("muted", "");
    v.play().catch(() => {});
  }, [clip?.key, clip?.webm, clip?.mp4]);

  if (!clip || (!clip.webm && !clip.mp4)) return null;

  const next = () => setIndex((i) => (i + 1) % clips.length);
  // With <source> children the error fires on the source, not the video; the
  // last source failing means the browser could not play this clip at all.
  const skip = () => {
    if (many && ++failed.current < clips.length) next();
  };

  return (
    <video
      key={`${index}|${clip.key}|${clip.webm ?? ""}|${clip.mp4 ?? ""}`}
      ref={ref}
      className={className}
      aria-label={label}
      autoPlay
      muted
      playsInline
      loop={!many}
      preload="auto"
      onPlaying={() => (failed.current = 0)}
      onEnded={many ? next : undefined}
    >
      {clip.mp4 && <source src={clip.mp4} type="video/mp4" onError={clip.webm ? undefined : skip} />}
      {clip.webm && <source src={clip.webm} type="video/webm" onError={skip} />}
    </video>
  );
}
