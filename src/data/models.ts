import type { Model, ModelColor, ModelImage } from "./types";

/**
 * נתוני שבעת הדגמים, לפי סדר התצוגה באתר.
 * מחיר, תוכן, טכנולוגיות, מפרט וקישור: null עד לקבלת האקסל.
 */

const studio =
  (slug: string) =>
  (
    id: string,
    name: string,
    bounds: ModelColor["bounds"],
    extra: Partial<ModelColor> = {},
  ): ModelColor => ({
    id,
    name,
    bounds,
    image: `/images/${slug}/studio/${slug}-${id}.webp`,
    price: null,
    ...extra,
  });

const ambience = (
  slug: string,
  n: number,
  width: number,
  height: number,
  alt: string,
): ModelImage => ({
  src: `/images/${slug}/ambience/${slug}-ambience-0${n}.webp`,
  width,
  height,
  alt,
});

const pendingContent = {
  headline: null,
  story: null,
  technologies: null,
  specs: null,
  dlbUrl: null,
} as const;

const metropolis = studio("metropolis-sw");
const gt = studio("xp400-gt");
const allure = studio("xp400-allure");
const pulsion = studio("pulsion-evo-125");
const urban = studio("pulsion-evo-urban-125");
const django = studio("django-125");
const kisbee = studio("kisbee-m-125");

export const models: Model[] = [
  {
    slug: "metropolis-sw",
    name: "Metropolis SW",
    nameLines: ["Metropolis", "SW"],
    showroomColor: "mystic-green",
    scale: 1,
    colors: [
      metropolis("mystic-green", "Mystic Green", [52, 220, 1550, 1327]),
      metropolis("pearly-black", "Pearly Black", [118, 291, 1484, 1329]),
    ],
    hero: ambience("metropolis-sw", 1, 1920, 1371, "רוכב על Metropolis SW ירוק בכיכר עירונית מרוצפת"),
    ambience: [
      ambience("metropolis-sw", 2, 1400, 1050, "Metropolis SW ירוק חונה ליד בנייני אבן"),
    ],
    theme: {
      wall: "#c9c3b7",
      wallActive: "#d6d1c6",
      set: "#b8b1a3",
      floor: "#9b9588",
      ink: "#14221f",
      floorInk: "#0c1513",
    },
    ...pendingContent,
  },
  {
    slug: "xp400-gt",
    name: "XP 400 GT",
    nameLines: ["XP 400", "GT"],
    showroomColor: "satin-titanium",
    scale: 0.96,
    colors: [
      gt("satin-titanium", "Satin Titanium", [109, 146, 1538, 1448]),
      gt("matt-black", "Matt Black", [48, 112, 1551, 1483]),
    ],
    hero: ambience("xp400-gt", 2, 2400, 1600, "XP 400 GT שחור מהצד על קרקע וולקנית כהה"),
    ambience: [
      ambience("xp400-gt", 1, 2400, 1600, "XP 400 GT שחור במישור כהה מול גבעה בצבעי סתיו"),
    ],
    theme: {
      wall: "#2b2a2c",
      wallActive: "#363436",
      set: "#8f3b18",
      floor: "#161517",
      ink: "#f3f1ee",
      floorInk: "#f3f1ee",
    },
    ...pendingContent,
  },
  {
    slug: "xp400-allure",
    name: "XP 400 Allure",
    nameLines: ["XP 400", "Allure"],
    showroomColor: "pulsar-blue",
    scale: 0.96,
    colors: [
      allure("pulsar-blue", "Pulsar Blue", [83, 78, 1518, 1445]),
      allure("sideral-mat-black", "Sideral Mat Black", [75, 142, 1524, 1521]),
    ],
    hero: ambience("xp400-allure", 2, 2121, 1414, "XP 400 Allure שחור מתחת לגשר בטון מעוגל בשעת שקיעה"),
    ambience: [
      ambience("xp400-allure", 1, 2156, 1391, "XP 400 Allure שחור מהצד מול קו רקיע של מגדלים"),
    ],
    theme: {
      wall: "#aeb6bd",
      wallActive: "#bcc4ca",
      set: "#d3d9dd",
      floor: "#89929a",
      ink: "#101820",
      floorInk: "#080d12",
    },
    ...pendingContent,
  },
  {
    slug: "pulsion-evo-125",
    name: "Pulsion EVO 125",
    nameLines: ["Pulsion EVO", "125"],
    showroomColor: "luxus-grey",
    scale: 0.86,
    colors: [
      pulsion("luxus-grey", "Luxus Grey", [191, 78, 1409, 1460]),
      pulsion("midnight-blue", "Midnight Blue", [190, 78, 1409, 1460]),
      pulsion("sideral-matt-black", "Sideral Matt Black", [191, 78, 1409, 1460]),
    ],
    hero: ambience("pulsion-evo-125", 3, 2400, 1600, "Pulsion EVO 125 כחול בלילה מול חזית מוארת"),
    ambience: [
      ambience("pulsion-evo-125", 1, 1920, 1221, "Pulsion EVO 125 אפור עם פנס דולק ליד מגדל זכוכית"),
      ambience("pulsion-evo-125", 2, 2400, 1600, "רוכב על Pulsion EVO 125 אפור בלילה עם פנס דולק"),
      ambience("pulsion-evo-125", 4, 2400, 1600, "תא האחסון הפתוח של Pulsion EVO 125 עם שתי קסדות"),
      ambience("pulsion-evo-125", 5, 2400, 1538, "שלושה כלי Pulsion EVO בשורה מול חזית מוארת"),
    ],
    theme: {
      wall: "#1b2f66",
      wallActive: "#23408c",
      set: "#c4d6ee",
      floor: "#101c40",
      ink: "#f2f6fc",
      floorInk: "#f2f6fc",
    },
    ...pendingContent,
  },
  {
    slug: "pulsion-evo-urban-125",
    name: "Pulsion EVO Urban 125",
    nameLines: ["Pulsion EVO", "Urban 125"],
    showroomColor: "mat-black",
    scale: 1,
    colors: [
      urban("mat-black", "Mat Black", [52, 101, 1550, 1445]),
      urban("luxus-grey", "Luxus Grey", [52, 217, 1550, 1323]),
      urban("midnight-blue", "Midnight Blue", [52, 101, 1550, 1447]),
    ],
    hero: ambience("pulsion-evo-urban-125", 2, 1920, 1280, "Pulsion EVO Urban 125 שחור בלילה מול מגדלי משרדים מוארים"),
    ambience: [
      ambience("pulsion-evo-urban-125", 1, 1920, 1280, "Pulsion EVO Urban 125 שחור עם ארגז אחורי בתאורת לילה"),
    ],
    theme: {
      wall: "#d29a3f",
      wallActive: "#e0a94b",
      set: "#b98230",
      floor: "#a87830",
      ink: "#1d1407",
      floorInk: "#0f0a03",
    },
    ...pendingContent,
  },
  {
    slug: "django-125",
    name: "Django 125",
    nameLines: ["Django", "125"],
    showroomColor: "dragon-red-milky-white",
    scale: 0.96,
    colors: [
      django("dragon-red-milky-white", "Dragon Red / Milky White", [63, 79, 1538, 1455]),
      django("deep-lake-green-satin-silver", "Deep Lake Green / Satin Silver", [63, 78, 1537, 1454]),
      django("dark-shadow-mad-black", "Mad Black", [63, 79, 1538, 1455], { edition: "Dark Shadow" }),
      django("hot-color-paradise-blue", "Paradise Blue", [77, 79, 1523, 1457], { edition: "Hot Color" }),
      django("hot-color-pistachio", "Pistachio", [60, 80, 1540, 1458], { edition: "Hot Color" }),
      django("riviera-ink-black-cosmic-grey", "Ink Black / Cosmic Grey", [63, 78, 1538, 1455], { edition: "Riviera" }),
      django("sport-caribbean-yellow", "Caribbean Yellow", [63, 79, 1538, 1455], { edition: "Sport" }),
      django("sport-milky-white", "Milky White", [96, 80, 1504, 1459], { edition: "Sport" }),
      django("tt-space-blue", "Space Blue", [64, 79, 1537, 1455], { edition: "TT" }),
      django("cafe-racer-lichen-grey", "Lichen Grey", [52, 89, 1549, 1443], { edition: "Cafe Racer" }),
    ],
    hero: ambience("django-125", 1, 2400, 1600, "Django 125 באדום ולבן על רציף הסיין בפריז"),
    ambience: [
      ambience("django-125", 2, 2400, 1600, "Django 125 בצבע פיסטוק מול בניין אבן פריזאי"),
      ambience("django-125", 3, 2400, 1600, "Django 125 בצבע פיסטוק מתחת לעץ על שפת הנהר"),
      ambience("django-125", 4, 1080, 1350, "Django 125 לבן עם פסים כחולים מול דלת כחולה"),
    ],
    theme: {
      wall: "#a9c48f",
      wallActive: "#b8d29d",
      set: "#d9e6c8",
      floor: "#7f9c66",
      ink: "#16260f",
      floorInk: "#0c1608",
    },
    ...pendingContent,
  },
  {
    slug: "kisbee-m-125",
    name: "Kisbee M 125",
    nameLines: ["Kisbee M", "125"],
    showroomColor: "antarctica-white",
    scale: 0.96,
    colors: [
      kisbee("antarctica-white", "Antarctica White", [104, 80, 1496, 1453]),
      kisbee("jet-black", "Jet Black", [104, 80, 1496, 1453]),
      kisbee("mat-black", "Mat Black", [141, 79, 1462, 1447]),
      kisbee("onyx-grey-mat", "Onyx Grey Mat", [141, 79, 1462, 1447]),
    ],
    hero: ambience("kisbee-m-125", 1, 2288, 1088, "שני כלי Kisbee M 125, שחור ולבן, על טיילת בשקיעה"),
    ambience: [
      ambience("kisbee-m-125", 2, 1600, 1600, "Kisbee M 125 לבן ברחוב אבן מעל המפרץ"),
      ambience("kisbee-m-125", 3, 1600, 1600, "Kisbee M 125 לבן ליד בית קפה ברחוב מוצל"),
      ambience("kisbee-m-125", 4, 1600, 1600, "Kisbee M 125 שחור בערב מעל אורות העיר"),
      ambience("kisbee-m-125", 5, 1600, 1600, "Kisbee M 125 שחור מול בניין עם מרפסות מעוגלות"),
    ],
    theme: {
      wall: "#e58a64",
      wallActive: "#f09a74",
      set: "#f7c98e",
      floor: "#cb7350",
      ink: "#2a0f05",
      floorInk: "#1a0802",
    },
    ...pendingContent,
  },
];

export const getModel = (slug: string) => models.find((m) => m.slug === slug);

export const getColor = (model: Model, id = model.showroomColor) =>
  model.colors.find((c) => c.id === id) ?? model.colors[0];
