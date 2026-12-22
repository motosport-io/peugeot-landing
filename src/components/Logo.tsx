import Image from "next/image";
import type { Asset } from "@/config/site";
import { Pending } from "./Pending";

export function Logo({ asset, placeholder, className }: { asset: Asset | null; placeholder: string; className?: string }) {
  if (!asset) return <Pending>{placeholder}</Pending>;
  return <Image src={asset.src} width={asset.width} height={asset.height} alt={asset.alt} className={className} unoptimized />;
}
