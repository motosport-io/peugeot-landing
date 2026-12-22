import type { CSSProperties } from "react";
import { getColor, models } from "@/data/models";
import type { Model } from "@/data/types";
import { modelPrice } from "@/lib/price";
import { BaySet } from "./BaySet";
import { Pending } from "./Pending";
import { BayLink } from "./StageTransition";
import { StudioImage } from "./StudioImage";

function Price({ model }: { model: Model }) {
  const price = modelPrice(model);
  if (!price) return <Pending>מחיר יעודכן</Pending>;
  return (
    <span className="bay-price">
      {price.from && <span className="font-he text-sm font-normal">החל מ-</span>}
      {price.amount}
    </span>
  );
}

function Bay({ model, index }: { model: Model; index: number }) {
  const { theme } = model;
  const color = getColor(model);
  const style = {
    "--i": index,
    "--scale": model.scale,
    "--wall": theme.wall,
    "--wall-active": theme.wallActive,
    "--set": theme.set,
    "--floor": theme.floor,
    "--ink": theme.ink,
    "--floor-ink": theme.floorInk,
  } as CSSProperties;

  return (
    <li className="bay-slot">
      <BayLink slug={model.slug} className="bay" style={style}>
        <BaySet slug={model.slug} />
        <span className="bay-floor" aria-hidden />
        <h2 className="bay-name latin" lang="en">
          <span>{model.nameLines[0]}</span> <span>{model.nameLines[1]}</span>
        </h2>
        <div className="bay-bike">
          <StudioImage
            color={color}
            alt={`${model.name} בצבע ${color.name}`}
            sizes="(min-width: 1024px) 24vw, 50vw"
            priority={index < 4}
          />
        </div>
        <div className="bay-foot">
          <Price model={model} />
          <svg className="bay-arrow" viewBox="0 0 24 12" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
            <path d="M24 6H1M6.5 .8 1 6l5.5 5.2" />
          </svg>
          <span className="sr-only">לעמוד הדגם</span>
        </div>
      </BayLink>
    </li>
  );
}

export function Showroom() {
  return (
    <section className="showroom-wrap" aria-labelledby="showroom-title">
      <div className="order-last flex min-h-(--strip) items-center px-5 py-6 lg:px-8 lg:py-0">
        <h1 id="showroom-title" className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <span className="latin text-2xl" lang="en" dir="ltr">Peugeot Motocycles</span>
          <span className="text-base text-stage-muted">שבעה דגמים באולם התצוגה. בחרו דגם כדי להיכנס.</span>
        </h1>
      </div>
      <ul className="showroom">
        {models.map((m, i) => (
          <Bay key={m.slug} model={m} index={i} />
        ))}
      </ul>
    </section>
  );
}
