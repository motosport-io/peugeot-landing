import type { CSSProperties } from "react";
import { site } from "@/config/site";
import { getColor, models } from "@/data/models";
import type { Model } from "@/data/types";
import { modelPrice } from "@/lib/price";
import { BayScene } from "./BayScene";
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
  const color = getColor(model);
  const style = {
    "--i": index,
    "--scale": model.scale,
    "--accent": model.theme.accent,
  } as CSSProperties;

  return (
    <li className="bay-slot">
      <BayLink slug={model.slug} className="bay" style={style}>
        <BayScene scene={model.scene} priority={index < 2} />
        <h2 className="bay-name latin" lang="en">
          {model.nameLines.map((line) => (
            <span key={line}>{line} </span>
          ))}
        </h2>
        <div className="bay-bike">
          <StudioImage
            color={color}
            alt={`${model.name} בצבע ${color.name}`}
            sizes="(min-width: 1024px) 32vw, 64vw"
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

function Warranty() {
  const { years, label, scope } = site.warranty;
  return (
    <p className="warranty">
      <span className="warranty-years latin">{years}</span>{" "}
      <span className="flex flex-col">
        <span className="text-3xl leading-tight font-bold lg:text-4xl lg:leading-tight">{label}</span>{" "}
        <span className="text-xl text-stage-muted lg:text-2xl">{scope}</span>
      </span>
    </p>
  );
}

export function Showroom() {
  return (
    <section className="showroom-wrap" aria-labelledby="showroom-title">
      <div className="flex flex-col gap-7 px-5 pt-5 pb-7 lg:flex-row lg:items-center lg:justify-between lg:px-8 lg:pt-2 lg:pb-6">
        <Warranty />
        <h1 id="showroom-title" className="flex flex-col gap-1 max-lg:order-first lg:items-end">
          <span className="latin self-start text-2xl lg:self-end" lang="en" dir="ltr">{site.brand}</span>
          <span className="text-base text-stage-muted">שבעה דגמים באולם התצוגה. בחרו דגם כדי להיכנס.</span>
        </h1>
      </div>
      <ul className="showroom">
        {models.map((m, i) => (
          <Bay key={m.slug} model={m} index={i} />
        ))}
      </ul>
      <p className="flex items-center px-5 py-6 text-base text-stage-muted lg:h-18 lg:px-8 lg:py-0">{site.priceNote}</p>
    </section>
  );
}
