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
  /** מחיר רכישה בש"ח. null = טרם סופק. */
  price: number | null;
};

export type ModelTheme = {
  /** צבע הקיר בחלון התצוגה, ובמעבר עכבר. */
  wall: string;
  wallActive: string;
  /** צבע התפאורה המצוירת. */
  set: string;
  floor: string;
  ink: string;
  /** צבע הטקסט על הרצפה. */
  floorInk: string;
};

export type Model = {
  slug: string;
  name: string;
  /** חלוקת השם לשתי שורות בתצוגה. */
  nameLines: [string, string];
  /** הצבע שמוצג בעמוד הראשי. */
  showroomColor: string;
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
