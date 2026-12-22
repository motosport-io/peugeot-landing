import { site } from "@/config/site";
import { Logo } from "./Logo";
import { Pending } from "./Pending";

export function Footer() {
  const { contact, privacyUrl, accessibilityUrl } = site.footer;
  return (
    <footer className="flex flex-col gap-10 bg-stage px-5 pt-16 pb-28 lg:flex-row lg:items-end lg:justify-between lg:px-[5vw] lg:pt-20">
      <div className="flex flex-col items-start gap-5">
        <Logo asset={site.logos.dlb} placeholder="לוגו דלב מוטוספורט" className="h-10 w-auto self-start" />
        <p className="text-lg">{site.importerLine}</p>
      </div>
      <ul className="flex flex-wrap gap-x-8 gap-y-3 text-stage-muted">
        {contact ? (
          contact.map((c) => <li key={c.href}><a href={c.href} className="hover:underline">{c.label}</a></li>)
        ) : (
          <li><Pending>פרטי התקשרות</Pending></li>
        )}
        <li>{privacyUrl ? <a href={privacyUrl} className="hover:underline">מדיניות פרטיות</a> : <Pending>מדיניות פרטיות</Pending>}</li>
        <li>{accessibilityUrl ? <a href={accessibilityUrl} className="hover:underline">הצהרת נגישות</a> : <Pending>הצהרת נגישות</Pending>}</li>
      </ul>
    </footer>
  );
}
