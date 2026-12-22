import type { ModelImage } from "./types";

export type HeritageChapter = {
  id: string;
  title: string;
  titleHe: string;
  /** טקסט מאושר בלבד. null = טרם סופק. */
  body: string | null;
  /** בינתיים תמונות אווירה של הדגמים. להחליף בתמונות מורשת רשמיות. */
  image: ModelImage;
};

export const heritage: HeritageChapter[] = [
  {
    id: "heritage",
    title: "Heritage",
    titleHe: "ההיסטוריה והמורשת",
    body: null,
    image: {
      src: "/images/django-125/ambience/django-125-ambience-01.webp",
      width: 2400,
      height: 1600,
      alt: "Django 125 באדום ולבן על רציף הסיין בפריז",
    },
  },
  {
    id: "design",
    title: "Design",
    titleHe: "העיצוב",
    body: null,
    image: {
      src: "/images/xp400-allure/ambience/xp400-allure-ambience-02.webp",
      width: 2121,
      height: 1414,
      alt: "XP 400 Allure שחור מתחת לגשר בטון מעוגל בשעת שקיעה",
    },
  },
  {
    id: "innovation",
    title: "Innovation",
    titleHe: "החדשנות",
    body: null,
    image: {
      src: "/images/pulsion-evo-125/ambience/pulsion-evo-125-ambience-02.webp",
      width: 2400,
      height: 1600,
      alt: "רוכב על Pulsion EVO 125 אפור בלילה עם פנס דולק",
    },
  },
];
