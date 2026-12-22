"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef, useState } from "react";
import { heritage, type HeritageChapter } from "@/data/heritage";
import { Pending } from "./Pending";

function Chapter({ chapter, onActive }: { chapter: HeritageChapter; onActive: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 0.5], ["-14%", "0%"]);

  return (
    <motion.article
      ref={ref}
      onViewportEnter={onActive}
      viewport={{ margin: "-50% 0px -50% 0px" }}
      className="flex flex-col justify-center gap-6 lg:min-h-[78svh]"
    >
      <div className="relative aspect-3/2 lg:hidden">
        <Image src={chapter.image.src} alt={chapter.image.alt} fill sizes="100vw" className="object-cover" />
      </div>
      <div className="px-5 lg:px-0">
        <motion.p
          style={{ x }}
          className="latin w-fit text-[clamp(3rem,7.2vw,8rem)] leading-[0.95]"
          lang="en"
        >
          {chapter.title}
        </motion.p>
        <h3 className="mt-5 text-2xl font-bold">{chapter.titleHe}</h3>
        <p className="mt-3 max-w-[38ch] text-lg leading-relaxed text-paper-muted">
          {chapter.body ?? <Pending>טקסט מאושר יתווסף כאן</Pending>}
        </p>
      </div>
    </motion.article>
  );
}

export function Heritage() {
  const [active, setActive] = useState(0);
  return (
    <section id="heritage" aria-labelledby="heritage-title" className="bg-paper text-paper-ink">
      <h2 id="heritage-title" className="px-5 pt-20 text-3xl font-bold lg:px-[5vw] lg:pt-28 lg:text-5xl">
        המורשת של פיג&apos;ו
      </h2>
      <div className="lg:grid lg:grid-cols-[5fr_7fr] lg:gap-[5vw]">
        <div className="flex flex-col gap-20 py-12 lg:gap-0 lg:py-0 lg:ps-[5vw]">
          {heritage.map((c, i) => (
            <Chapter key={c.id} chapter={c} onActive={() => setActive(i)} />
          ))}
        </div>
        <div className="hidden lg:block">
          <div className="sticky top-(--header) flex h-[calc(100svh-var(--header))] items-center">
            <div className="relative aspect-3/2 w-full overflow-hidden">
              {heritage.map((c, i) => (
                <motion.div
                  key={c.id}
                  className="absolute inset-0"
                  initial={false}
                  animate={{ clipPath: i <= active ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)" }}
                  transition={{ duration: 0.8, ease: [0.22, 0.8, 0.2, 1] }}
                  aria-hidden={i !== active}
                >
                  <Image src={c.image.src} alt={c.image.alt} fill sizes="58vw" className="object-cover" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
