import { models } from "@/data/models";
import { heritage } from "@/data/heritage";
import { isLive, site, siteUrl } from "./site";

/** רשימת כל מה שעדיין חסר לפני עלייה לאוויר. */
export function missingForRelease(): string[] {
  const missing: string[] = [];
  if (!siteUrl) missing.push("דומיין");
  if (!site.whatsapp.number) missing.push("מספר וואטסאפ");
  if (!site.warranty.terms) missing.push("תנאי האחריות");
  if (!site.logos.peugeot) missing.push("לוגו Peugeot Motocycles");
  if (!site.logos.dlb) missing.push("לוגו דלב מוטוספורט");
  if (!site.footer.contact) missing.push("פרטי התקשרות");
  if (!site.footer.privacyUrl) missing.push("מדיניות פרטיות");
  if (!site.footer.accessibilityUrl) missing.push("הצהרת נגישות");
  for (const m of models) {
    if (!m.price) missing.push(`מחיר: ${m.name}`);
  }
  for (const h of heritage) if (!h.body) missing.push(`מורשת: ${h.title}`);
  return missing;
}

/** מונע פרסום של חיוויים זמניים: בנייה במצב live נכשלת אם חסר מידע. */
export function assertReleasable() {
  if (!isLive) return;
  const missing = missingForRelease();
  if (missing.length) {
    throw new Error(`לא ניתן לבנות גרסת live. חסר: ${missing.join(", ")}`);
  }
}
