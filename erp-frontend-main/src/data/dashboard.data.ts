import type {
  ActiveCourse,
  Certificate,
  CompletedCourse,
  ContinueLearning,
  DashboardNavGroup,
  DashboardStat,
  InfoRow,
  PaymentRecord,
  ProfileCourse,
  RecommendedCourse,
  TestResult,
  WeekDay,
} from "../types/dashboard.type";

export const dashboardNav: DashboardNavGroup[] = [
  {
    title: "Online ta'lim",
    items: [
      { label: "Dashboard", icon: "home", path: "/dashboard" },
      { label: "Mening kurslarim", icon: "book", path: "/dashboard/courses" },
      { label: "Natijalarim", icon: "barChart", path: "/dashboard/results" },
      { label: "Sertifikatlarim", icon: "award", path: "/dashboard/certificates" },
    ],
  },
  {
    title: "Hisob",
    items: [
      { label: "Profil", icon: "user", path: "/dashboard/profile" },
      { label: "To'lovlar", icon: "creditCard", path: "/dashboard/payments" },
      { label: "Sozlamalar", icon: "settings", path: "#" },
    ],
  },
];

export const continueLearning: ContinueLearning = {
  image:
    "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=600&q=60",
  title: "React.js — zamonaviy frontend",
  module: "Modul 4 · 12-dars: useState va useEffect hooklari",
  completedLessons: 14,
  totalLessons: 32,
  progress: 62,
};

export const dashboardStats: DashboardStat[] = [
  {
    value: "3",
    label: "Faol online kurslar",
    icon: "book",
    color: "bg-blue-50 text-blue-600",
  },
  {
    value: "47",
    label: "O'rganilgan soat",
    icon: "clock",
    color: "bg-orange-50 text-orange-500",
    trend: "+4s",
  },
  {
    value: "2",
    label: "Tugallangan",
    icon: "checkSquare",
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    value: "2",
    label: "Sertifikatlar",
    icon: "award",
    color: "bg-purple-50 text-purple-600",
  },
];

export const activeCourses: ActiveCourse[] = [
  {
    image:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=600&q=60",
    category: "Frontend",
    categoryColor: "text-blue-600",
    title: "React.js — zamonaviy frontend",
    teacher: "Akmal Karimov",
    teacherPhoto: "https://i.pravatar.cc/40?img=12",
    completedLessons: 14,
    totalLessons: 32,
    progress: 62,
    progressColor: "bg-blue-600",
  },
  {
    image:
      "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&w=600&q=60",
    category: "Dasturlash",
    categoryColor: "text-orange-500",
    title: "Python asoslari",
    teacher: "Dilnoza Yusupova",
    teacherPhoto: "https://i.pravatar.cc/40?img=45",
    completedLessons: 8,
    totalLessons: 24,
    progress: 33,
    progressColor: "bg-orange-400",
  },
  {
    image:
      "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=600&q=60",
    category: "Dizayn",
    categoryColor: "text-purple-600",
    title: "UX/UI dizayn asoslari",
    teacher: "Sardor Aliyev",
    teacherPhoto: "https://i.pravatar.cc/40?img=33",
    completedLessons: 19,
    totalLessons: 20,
    progress: 95,
    progressColor: "bg-emerald-500",
  },
  {
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=60",
    category: "Marketing",
    categoryColor: "text-rose-500",
    title: "SMM va raqamli marketing",
    teacher: "Madina Rashidova",
    teacherPhoto: "https://i.pravatar.cc/40?img=47",
    completedLessons: 3,
    totalLessons: 18,
    progress: 17,
    progressColor: "bg-orange-400",
  },
];

export const myCoursesStats: DashboardStat[] = [
  {
    value: "3",
    label: "Davom etayotgan",
    icon: "book",
    color: "bg-blue-50 text-blue-600",
  },
  {
    value: "2",
    label: "Tugallangan",
    icon: "checkSquare",
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    value: "2",
    label: "Sertifikatlar",
    icon: "award",
    color: "bg-purple-50 text-purple-600",
  },
  {
    value: "47",
    label: "O'rganilgan soat",
    icon: "clock",
    color: "bg-orange-50 text-orange-500",
  },
];

export const completedCourses: CompletedCourse[] = [
  {
    image:
      "https://images.unsplash.com/photo-1627398242454-45a1465c2479?auto=format&fit=crop&w=600&q=60",
    title: "JavaScript asoslari",
    teacher: "Akmal Karimov",
    teacherPhoto: "https://i.pravatar.cc/40?img=12",
    finalScore: 94,
    grade: "A'lo",
  },
  {
    image:
      "https://images.unsplash.com/photo-1556075798-4825dfaaf498?auto=format&fit=crop&w=600&q=60",
    title: "Git va GitHub",
    teacher: "Jasur Rahimov",
    teacherPhoto: "https://i.pravatar.cc/40?img=15",
    finalScore: 88,
    grade: "Yaxshi",
  },
];

export const resultsStats: DashboardStat[] = [
  {
    value: "87%",
    label: "O'rtacha natija",
    icon: "barChart",
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    value: "11",
    label: "Yechilgan testlar",
    icon: "checkSquare",
    color: "bg-blue-50 text-blue-600",
  },
  {
    value: "10",
    label: "O'tilgan",
    icon: "check",
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    value: "95",
    label: "Eng yuqori ball",
    icon: "zap",
    color: "bg-purple-50 text-purple-600",
  },
];

export const testResults: TestResult[] = [
  {
    title: "Modul 4 testi: Hooklar",
    course: "React.js — zamonaviy frontend",
    date: "12-noyabr, 2025",
    score: 88,
    status: "passed",
  },
  {
    title: "Amaliyot: Komponentlar",
    course: "React.js — zamonaviy frontend",
    date: "28-oktabr, 2025",
    score: 95,
    status: "passed",
  },
  {
    title: "Funksiyalar va sikllar testi",
    course: "Python asoslari",
    date: "15-oktabr, 2025",
    score: 64,
    status: "retake",
  },
  {
    title: "Yakuniy loyiha: Figma maket",
    course: "UX/UI dizayn asoslari",
    date: "03-oktabr, 2025",
    score: 92,
    status: "passed",
  },
  {
    title: "Boshlang'ich test: JS asoslari",
    course: "Python asoslari",
    date: "21-sentabr, 2025",
    score: 78,
    status: "passed",
  },
];

export const paymentsStats: DashboardStat[] = [
  {
    value: "1 870 000",
    label: "Jami sarflangan (so'm)",
    icon: "dollar",
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    value: "3",
    label: "Sotib olingan kurslar",
    icon: "book",
    color: "bg-blue-50 text-blue-600",
  },
  {
    value: "1 080 000",
    label: "Bu yil sarflangan (so'm)",
    icon: "calendar",
    color: "bg-purple-50 text-purple-600",
  },
];

export const paymentHistory: PaymentRecord[] = [
  {
    date: "14-noyabr, 2025",
    course: "React.js — zamonaviy frontend",
    amount: 790000,
    method: "Payme",
    status: "paid",
  },
  {
    date: "02-oktabr, 2025",
    course: "Python asoslari",
    amount: 590000,
    method: "Uzcard",
    status: "paid",
  },
  {
    date: "18-avgust, 2025",
    course: "UX/UI dizayn asoslari",
    amount: 490000,
    method: "Click",
    status: "paid",
  },
];

export const paymentMethods: string[] = [
  "Payme",
  "Click",
  "Uzcard",
  "Visa / Mastercard",
];

export const profile = {
  firstName: "Bobur",
  lastName: "Tojiev",
  studentId: "ST-0123",
  joinedText: "2025-yil sentyabrdan beri",
  email: "bobur@example.uz",
  phone: "+998 90 123 45 67",
  location: "Toshkent, Chilonzor tumani",
  photo: "https://i.pravatar.cc/160?img=11",
};

export const profileStats: DashboardStat[] = [
  {
    value: "87%",
    label: "O'rtacha natija",
    icon: "checkCircle",
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    value: "47",
    label: "O'rganilgan soat",
    icon: "clock",
    color: "bg-blue-50 text-blue-600",
  },
  {
    value: "3",
    label: "Jami kurslar",
    icon: "book",
    color: "bg-blue-50 text-blue-600",
  },
  {
    value: "2",
    label: "Sertifikat",
    icon: "award",
    color: "bg-orange-50 text-orange-500",
  },
];

export const personalInfo: InfoRow[] = [
  { label: "Ism", value: "Bobur" },
  { label: "Familiya", value: "Tojiev" },
  { label: "Tug'ilgan sana", value: "14-mart, 2004" },
  { label: "Jins", value: "Erkak" },
  { label: "Email", value: "bobur@example.uz" },
  { label: "Telefon", value: "+998 90 123 45 67" },
  { label: "Manzil", value: "Toshkent sh., Chilonzor tumani, 19-mavze" },
];

export const professionalInfo: InfoRow[] = [
  { label: "Yo'nalish", value: "Frontend dasturlash" },
  { label: "Joriy daraja", value: "O'rta" },
  { label: "Maqsad", value: "Frontend dasturchi bo'lib ishga joylashish" },
  { label: "GitHub", value: "github.com/boburdev" },
  { label: "LinkedIn", value: "linkedin.com/in/bobur" },
];

export const profileCourses: ProfileCourse[] = [
  {
    title: "React.js — zamonaviy frontend",
    mentor: "Akmal Karimov",
    progress: 62,
    status: "active",
  },
  {
    title: "Python asoslari",
    mentor: "Dilnoza Yusupova",
    progress: 33,
    status: "active",
  },
  {
    title: "JavaScript asoslari",
    mentor: "Akmal Karimov",
    progress: 100,
    status: "completed",
  },
];

export const accountStatus: InfoRow[] = [
  { label: "Ro'yxatdan o'tgan", value: "2-sentyabr, 2025" },
  { label: "Sotib olingan kurslar", value: "3 ta" },
  { label: "Sertifikatlar", value: "2 ta" },
];

export const certificates: Certificate[] = [
  {
    title: "JavaScript asoslari",
    student: "Bobur Tojiev",
    earned: true,
    issuedDate: "20-noyabr, 2025",
    finalScore: 94,
    grade: "A'lo",
    certId: "UM-2025-0942",
  },
  {
    title: "Git va GitHub",
    student: "Bobur Tojiev",
    earned: true,
    issuedDate: "05-sentabr, 2025",
    finalScore: 88,
    grade: "Yaxshi",
    certId: "UM-2025-0731",
  },
  {
    title: "React.js — zamonaviy frontend",
    student: "Bobur Tojiev",
    earned: false,
    progress: 62,
  },
];

export const weekDays: WeekDay[] = [
  { label: "Du", status: "done" },
  { label: "Se", status: "done" },
  { label: "Cho", status: "done" },
  { label: "Pa", status: "done" },
  { label: "Ju", status: "today", value: "5" },
  { label: "Sh", status: "upcoming" },
  { label: "Ya", status: "upcoming" },
];

export const recommendedCourses: RecommendedCourse[] = [
  {
    image:
      "https://images.unsplash.com/photo-1627398242454-45a1465c2479?auto=format&fit=crop&w=600&q=60",
    category: "Frontend",
    categoryColor: "text-blue-600",
    title: "TypeScript chuqur",
    lessons: 32,
    hours: 18,
  },
  {
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=60",
    category: "Backend",
    categoryColor: "text-emerald-600",
    title: "Node.js va Express",
    lessons: 40,
    hours: 24,
  },
  {
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=600&q=60",
    category: "Dizayn",
    categoryColor: "text-purple-600",
    title: "Figma bilan prototiplash",
    lessons: 26,
    hours: 14,
  },
  {
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=60",
    category: "Data",
    categoryColor: "text-cyan-600",
    title: "SQL va ma'lumotlar bazasi",
    lessons: 22,
    hours: 12,
  },
];
