import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Pending } from "@/components/Pending";
import { getModel, models } from "@/data/models";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => models.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const model = getModel((await params).slug);
  return model ? { title: model.name, description: `${model.name} באולם התצוגה של Peugeot Motocycles בישראל.` } : {};
}

/** יעד זמני לשלב הראשון. עמוד הדגם המלא ייבנה לאחר אישור הכיוון העיצובי. */
export default async function ModelPage({ params }: Props) {
  const model = getModel((await params).slug);
  if (!model) notFound();
  return (
    <section className="stage-target" style={{ background: model.theme.wall, color: model.theme.ink }}>
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4 px-5 py-10 lg:px-8">
        <h1 className="latin text-[clamp(2.5rem,7vw,7rem)] leading-[0.95]" lang="en" dir="ltr">{model.name}</h1>
        <p className="text-lg"><Pending>עמוד הדגם ייבנה בשלב הבא</Pending></p>
      </div>
      <Image src={model.hero.src} alt={model.hero.alt} width={model.hero.width} height={model.hero.height} sizes="100vw" loading="eager" className="h-auto w-full" />
    </section>
  );
}
