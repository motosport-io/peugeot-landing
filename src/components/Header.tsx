import Link from "next/link";
import { site } from "@/config/site";
import { Logo } from "./Logo";

export function Header() {
  return (
    <header className="sticky top-0 z-30 flex h-(--header) items-center justify-between bg-stage px-5 lg:px-8">
      <Link href="/" aria-label="Peugeot Motocycles, לעמוד הראשי" className="flex h-11 items-center">
        <Logo asset={site.logos.peugeot} placeholder="לוגו Peugeot Motocycles" className="h-8 w-auto" />
      </Link>
      <nav aria-label="ניווט ראשי" className="flex gap-5 text-base lg:gap-8">
        <Link href="/" className="flex h-11 items-center underline-offset-8 hover:underline">כל הדגמים</Link>
        <Link href="/#heritage" className="flex h-11 items-center underline-offset-8 hover:underline">המורשת</Link>
      </nav>
    </header>
  );
}
