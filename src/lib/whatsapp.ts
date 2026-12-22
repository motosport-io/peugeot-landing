import { site } from "@/config/site";

/** קישור וואטסאפ עם הודעה מוכנה, או null כל עוד המספר לא סופק. */
export const whatsappUrl = (message: string) =>
  site.whatsapp.number
    ? `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`
    : null;
