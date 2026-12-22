import { isLive } from "@/config/site";

/** חיווי לחומר שטרם סופק. בנייה במצב live נכשלת לפני שהוא מוצג. */
export function Pending({ children }: { children: string }) {
  if (isLive) return null;
  return <span className="pending">{children}</span>;
}
