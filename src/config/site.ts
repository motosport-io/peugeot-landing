/**
 * הגדרות האתר הכלליות. זה הקובץ היחיד שצריך לערוך כדי לעדכן
 * וואטסאפ, לוגואים, פרטי קשר ומדידה.
 * null = טרם סופק. אין למלא ערך משוער.
 */

export type Asset = { src: string; width: number; height: number; alt: string };

export const site = {
  brand: "Peugeot Motocycles",
  titleSuffix: "Peugeot Motocycles ישראל",
  importerLine: "דלב מוטוספורט, היבואן הרשמי של Peugeot Motocycles בישראל",

  /** קובצי הלוגו הרשמיים. להניח ב-public/brand ולמלא כאן. */
  logos: {
    peugeot: null as Asset | null,
    dlb: null as Asset | null,
  },

  /** אחריות אחידה לכל הדגמים. terms: תנאים רשמיים, טרם סופקו. */
  warranty: { years: 4, label: "שנות אחריות", scope: "על כל הדגמים", terms: null as string | null },

  priceNote: 'המחירים כוללים מע"מ והוצאות רישוי.',

  whatsapp: {
    /** פורמט בינלאומי, ספרות בלבד, ללא + וללא 0 מוביל. */
    number: null as string | null,
    general: "שלום, אשמח לקבל פרטים נוספים על דגמי פיג'ו.",
    model: (model: string, color: string) =>
      `שלום, אשמח לקבל פרטים נוספים על דגם ${model} בצבע ${color}.`,
  },

  footer: {
    contact: null as { label: string; href: string }[] | null,
    privacyUrl: null as string | null,
    accessibilityUrl: null as string | null,
  },

  /** מזהי מדידה. אין הפעלה לפני אישור והגדרת הסכמה. */
  analytics: {
    ga4: null as string | null,
    gtm: null as string | null,
    metaPixel: null as string | null,
  },
};

/** הדומיין הסופי, כולל https. מוגדר כמשתנה סביבה לאחר קבלתו. */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? null;

/** רק הערך "live" מאפשר אינדוקס. כל ערך אחר הוא גרסת פיתוח. */
export const isLive = process.env.SITE_STAGE === "live";
