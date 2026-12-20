import { VANESSA_POSES, type PoseKey } from "@/data/vanessa";

const SCENE_WIDTHS = [480, 720, 1080, 1440];
const POSE_HEIGHTS = [400, 800, 1200, 1600];

function srcset(base: string, sizes: number[], ext: string) {
  return sizes.map((s) => `${base}-${s}.${ext} ${s}w`).join(", ");
}

type SceneProps = {
  scene: string;
  alt: string;
  sizes: string;
  className?: string;
  eager?: boolean;
};

/** A 3:4 office scene from public/vanessa/day (AVIF first, WebP fallback). */
export function VanessaScene({ scene, alt, sizes, className, eager }: SceneProps) {
  const base = `/vanessa/day/${scene}`;
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={srcset(base, SCENE_WIDTHS, "avif")} sizes={sizes} />
      <img
        src={`${base}-1080.webp`}
        srcSet={srcset(base, SCENE_WIDTHS, "webp")}
        sizes={sizes}
        width={1080}
        height={1440}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
      />
    </picture>
  );
}

type PoseProps = {
  pose: PoseKey;
  alt: string;
  /** Rendered height in CSS px; picks the file density. */
  height: number;
  className?: string;
  eager?: boolean;
};

/** A full-height cutout on a transparent background from public/vanessa/poses. */
export function VanessaPose({ pose, alt, height, className, eager }: PoseProps) {
  const base = `/vanessa/poses/${pose}`;
  const ratio = VANESSA_POSES[pose] / 1600;
  const width = Math.round(height * ratio);
  // srcset by width so the browser picks 1x/2x for the rendered size.
  const widths = POSE_HEIGHTS.map((h) => Math.round(h * ratio));
  const set = (ext: string) =>
    POSE_HEIGHTS.map((h, i) => `${base}-${h}.${ext} ${widths[i]}w`).join(", ");
  const sizes = `${width}px`;
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <img
        src={`${base}-800.webp`}
        srcSet={set("webp")}
        sizes={sizes}
        width={width}
        height={height}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
      />
    </picture>
  );
}
