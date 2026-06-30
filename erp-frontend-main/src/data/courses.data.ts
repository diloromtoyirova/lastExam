import type { CourseLevel, SortKey } from "../types/course.type";

export const categoryLabels: Record<string, string> = {
  frontend: "Frontend",
  backend: "Backend",
  design: "Dizayn",
  mobile: "Mobil",
  data: "Data Science",
  marketing: "Marketing",
  devops: "DevOps",
};

export const categoryLabel = (value: string): string =>
  categoryLabels[value] ?? value.charAt(0).toUpperCase() + value.slice(1);

export const levelOptions: { value: CourseLevel | "all"; label: string }[] = [
  { value: "all", label: "Barchasi" },
  { value: "beginner", label: "Boshlovchi" },
  { value: "intermediate", label: "O'rtacha" },
  { value: "advanced", label: "Mutaxassis" },
];

export const levelLabels: Record<CourseLevel, string> = {
  beginner: "Boshlovchi",
  intermediate: "O'rtacha",
  advanced: "Mutaxassis",
};

export const sortOptions: { value: SortKey; label: string }[] = [
  { value: "popular", label: "Eng mashhur" },
  { value: "newest", label: "Eng yangi" },
  { value: "price-asc", label: "Avval arzon" },
  { value: "price-desc", label: "Avval qimmat" },
  { value: "rating", label: "Reyting bo'yicha" },
];

export const durationOptions: {
  value: string;
  label: string;
  match: (months: number) => boolean;
}[] = [
  { value: "1-3", label: "1-3 oy", match: (m) => m >= 1 && m <= 3 },
  { value: "3-6", label: "3-6 oy", match: (m) => m > 3 && m <= 6 },
  { value: "6+", label: "6+ oy", match: (m) => m > 6 },
];

export const PAGE_SIZE = 9;

export const learnFallback = [
  "Asoslar va sintaksis",
  "Amaliy loyihalar ustida ishlash",
  "Real biznes masalalarini yechish",
  "Eng yaxshi amaliyotlar (best practices)",
  "Git va GitHub bilan ishlash",
  "Portfolio yaratish",
  "Jamoa bo'lib ishlash ko'nikmalari",
  "Intervyuga tayyorgarlik",
];

export const audienceList = [
  "Yo'nalish bilan tanish bo'lmagan boshlovchilar uchun",
  "Karyerasini o'zgartirmoqchi bo'lganlar uchun",
  "Bilimini chuqurlashtirmoqchi bo'lgan amaliyotchilar uchun",
  "Yangi mahorat o'rganishga qiziqqan har kim uchun",
];

export const requiredSkills = [
  "Kompyuter savodxonligi",
  "Mantiqiy fikrlash",
  "O'rganishga ishtiyoq",
];
