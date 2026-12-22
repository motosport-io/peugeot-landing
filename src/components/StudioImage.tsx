import Image from "next/image";
import type { ModelColor } from "@/data/types";

const CANVAS = 1600;

/** מציג את תמונת הסטודיו המקורית כך שהכלי ממלא את התיבה והגלגלים בתחתיתה. */
export function StudioImage({
  color,
  alt,
  sizes,
  priority = false,
}: {
  color: ModelColor;
  alt: string;
  sizes: string;
  priority?: boolean;
}) {
  const [x0, y0, x1, y1] = color.bounds;
  const w = x1 - x0;
  const h = y1 - y0;
  return (
    <div className="relative" style={{ aspectRatio: `${w} / ${h}` }}>
      <Image
        src={color.image}
        alt={alt}
        width={CANVAS}
        height={CANVAS}
        sizes={sizes}
        quality={85}
        loading={priority ? "eager" : "lazy"}
        className="absolute h-auto max-w-none"
        style={{
          width: `${(CANVAS / w) * 100}%`,
          left: `${(-x0 / w) * 100}%`,
          top: `${(-y0 / h) * 100}%`,
        }}
      />
    </div>
  );
}
