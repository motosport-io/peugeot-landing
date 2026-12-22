"use client";

import { Pending } from "@/components/Pending";
import { site } from "@/config/site";
import { track } from "@/lib/analytics";
import { whatsappUrl } from "@/lib/whatsapp";

const shape =
  "fixed bottom-5 left-5 z-40 flex h-12 items-center rounded-full bg-[#0b5c3b] px-6 text-base font-bold text-white lg:left-8";

export function WhatsAppFloat() {
  const url = whatsappUrl(site.whatsapp.general);
  if (!url) {
    return (
      <span className={shape} title="מספר הוואטסאפ טרם סופק">
        <Pending>וואטסאפ</Pending>
      </span>
    );
  }
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className={shape} onClick={() => track({ name: "whatsapp_click" })}>
      וואטסאפ
    </a>
  );
}
