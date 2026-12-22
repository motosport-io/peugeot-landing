export type ModelImage = { src: string; width: number; height: number; alt: string };

export type ModelColor = {
  id: string;
  /** השם כפי שהוא מופיע בשם הקובץ, עד לאימות האיות הרשמי. */
  name: string;
  /** שם הגרסה, כאשר הוא חלק משם הקובץ (Django). */
  edition?: string;
  image: string;
  /** גבולות הכלי בתוך תמונת 1600x1600: שמאל, עליון, ימין, תחתון. */
  bounds: [number, number, number, number];
  /** ערך תצוגה שנדגם מהתמונה, לא קוד צבע רשמי. ייקבע בשלב עמודי הדגם. */
  swatch?: string[];
  /** רק אם לצבע הזה מחיר שונה ממחיר הדגם. אין למלא ללא אישור. */
  price?: number;
};

/** אזור בתמונת אווירה שאין בו כלי, באחוזים מהתמונה המקורית. הקובץ עצמו לא נחתך. */
export type Region = { left: number; top: number; right: number; bottom: number };

export type Scene = {
  image: ModelImage;
  region: Region;
  /** תאורת הרקע בלבד, 1 = כמו במקור. אינו משפיע על תמונת הכלי. */
  exposure?: number;
  /** אזור רחב לחלון ברוחב מלא במובייל. */
  wideRegion?: Region;
};

export type ModelTheme = {
  /** גוון ההדגשה של הדגם, לשורה השנייה בשם. */
  accent: string;
};

export type Model = {
  slug: string;
  name: string;
  /** חלוקת השם לשורות בתצוגה. */
  nameLines: string[];
  /** מחיר רכישה בש"ח, כולל מע"מ והוצאות רישוי. null = טרם סופק. */
  price: number | null;
  /** הצבע שמוצג בעמוד הראשי. */
  showroomColor: string;
  /** הרקע הצילומי של חלון הדגם. */
  scene: Scene;
  /** יחס גודל בתצוגה, לאיזון בין זוויות צילום שונות. */
  scale: number;
  colors: ModelColor[];
  hero: ModelImage;
  ambience: ModelImage[];
  theme: ModelTheme;

  /** התוכן הבא מגיע מהאקסל בלבד. */
  headline: string | null;
  story: { title: string; body: string }[] | null;
  technologies: [{ title: string; body: string }, { title: string; body: string }] | null;
  specs: { label: string; value: string }[] | null;
  dlbUrl: string | null;
  video?: { src: string; poster: string };
};
