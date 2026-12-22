"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ComponentProps, type MouseEvent } from "react";
import { captureUtm, track } from "@/lib/analytics";

/** תקרת המתנה, כדי שהמעבר לעולם לא יחסום ניווט איטי. */
const MAX_WAIT_MS = 500;
let settle: (() => void) | null = null;

/** מסמן למעבר שהעמוד החדש כבר מוצג. */
export function StageTransitionListener() {
  const pathname = usePathname();
  useEffect(() => {
    settle?.();
    settle = null;
  }, [pathname]);
  useEffect(() => {
    captureUtm();
  }, []);
  return null;
}

/** קישור לעמוד דגם: החלון שנלחץ מתרחב לעמוד. ללא תמיכת דפדפן זהו קישור רגיל. */
export function BayLink({ slug, ...props }: { slug: string } & Omit<ComponentProps<typeof Link>, "href">) {
  const router = useRouter();
  const href = `/models/${slug}`;

  function onClick(e: MouseEvent<HTMLAnchorElement>) {
    track({ name: "model_select", model: slug });
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !document.startViewTransition) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    e.preventDefault();
    const bay = e.currentTarget;
    bay.style.viewTransitionName = "stage";
    const transition = document.startViewTransition(
      () =>
        new Promise<void>((resolve) => {
          settle = resolve;
          setTimeout(resolve, MAX_WAIT_MS);
          router.push(href);
        }),
    );
    transition.ready.catch(() => {});
    transition.finished.catch(() => {}).finally(() => {
      bay.style.viewTransitionName = "";
    });
  }

  return <Link {...props} href={href} onClick={onClick} />;
}
