import { MEDIA_PHOTOS, type MediaFitMode } from "@/data/media-manifest";

const manifestBySrc = new Map(
  MEDIA_PHOTOS.filter((p) => p.src).map((p) => [p.src, p])
);

const manifestByThumb = new Map(
  MEDIA_PHOTOS.filter((p) => p.thumb).map((p) => [p.thumb, p])
);

export function resolveMediaDisplay(
  src: string,
  override?: { focus?: string | null; fit?: MediaFitMode | null }
): { focus: string; fit: MediaFitMode } {
  const entry = manifestBySrc.get(src) || manifestByThumb.get(src);
  return {
    focus: override?.focus || entry?.focus || "50% 60%",
    fit: override?.fit || entry?.fit || "cover",
  };
}
