import type { Model } from "@/data/types";

const shekel = new Intl.NumberFormat("he-IL", {
  style: "currency",
  currency: "ILS",
  maximumFractionDigits: 0,
});

export const formatPrice = (n: number) => shekel.format(n);

/** מחיר לתצוגה בעמוד הראשי. "החל מ-" רק כאשר יש יותר ממחיר אחד. */
export function modelPrice(model: Model): { amount: string; from: boolean } | null {
  const { price } = model;
  if (!price) return null;
  const known = model.colors.map((c) => c.price ?? price);
  return { amount: formatPrice(Math.min(...known)), from: new Set(known).size > 1 };
}
