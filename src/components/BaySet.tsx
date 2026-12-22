import type { ReactNode } from "react";

/**
 * תפאורה מצוירת לכל חלון, לפי המקום שבו צולם הדגם בתמונות האווירה.
 * צורות שטוחות בלבד, ללא כלי רכב.
 */
const sets: Record<string, ReactNode> = {
  // חזית אבן עם חלונות גבוהים
  "metropolis-sw": [0, 1, 2].flatMap((col) =>
    [0, 1].map((row) => (
      <rect key={`${col}-${row}`} x={22 + col * 60} y={205 + row * 158} width="36" height="122" />
    )),
  ),
  // קו רכס בצבעי סתיו
  "xp400-gt": <path d="M0 330 L58 262 L96 286 L150 214 L200 252 V500 H0 Z" />,
  // קשת הגשר
  "xp400-allure": (
    <path d="M0 250 C90 254 142 296 150 500 H200 V206 C140 190 60 192 0 206 Z" />
  ),
  // עמודי אור
  "pulsion-evo-125": [18, 62, 106, 150, 194].map((x) => (
    <rect key={x} x={x - 4} y="196" width="8" height="304" />
  )),
  // חלונות משרדים
  "pulsion-evo-urban-125": Array.from({ length: 7 }, (_, r) =>
    [0, 1, 2, 3].map((c) =>
      (r * 3 + c * 5) % 7 < 5 ? (
        <rect key={`${r}-${c}`} x={10 + c * 47} y={200 + r * 43} width="39" height="30" />
      ) : null,
    ),
  ),
  // שער פריזאי מקושת
  "django-125": <path d="M20 500 V275 A80 80 0 0 1 180 275 V500 Z" />,
  // שמש מעל הים
  "kisbee-m-125": <circle cx="100" cy="330" r="96" />,
};

/** קשת ושמש שומרות על צורתן; שאר התפאורות נמתחות עם רוחב החלון. */
const keepsShape = new Set(["django-125", "kisbee-m-125"]);

export function BaySet({ slug }: { slug: string }) {
  return (
    <svg className="bay-set" viewBox="0 190 200 310" preserveAspectRatio={keepsShape.has(slug) ? "xMidYMax meet" : "none"} aria-hidden>
      {sets[slug]}
    </svg>
  );
}
