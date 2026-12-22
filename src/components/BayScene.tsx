import Image from "next/image";
import type { CSSProperties } from "react";
import type { Region, Scene } from "@/data/types";

const regionVars = (r: Region, prefix = "") => ({
  [`--${prefix}l`]: r.left / 100,
  [`--${prefix}t`]: r.top / 100,
  [`--${prefix}w`]: (r.right - r.left) / 100,
  [`--${prefix}h`]: (r.bottom - r.top) / 100,
});

/** רקע צילומי מתוך תמונת האווירה, ללא הכלי שמופיע בה. */
export function BayScene({ scene, priority }: { scene: Scene; priority: boolean }) {
  const { image, region, wideRegion = region } = scene;
  const vars = {
    ...regionVars(region),
    ...regionVars(wideRegion, "wide-"),
    "--ratio": image.width / image.height,
  } as CSSProperties;
  return (
    <>
      <div className="bay-frame">
        <div className="bay-scene" style={vars}>
          <Image
            src={image.src}
            alt=""
            width={image.width}
            height={image.height}
            style={scene.exposure ? { filter: `brightness(${scene.exposure})` } : undefined}
            sizes="(min-width: 1024px) 1100px, (min-width: 640px) 1200px, 640px"
            loading={priority ? "eager" : "lazy"}
          />
        </div>
      </div>
      <span className="bay-shade" aria-hidden />
    </>
  );
}
