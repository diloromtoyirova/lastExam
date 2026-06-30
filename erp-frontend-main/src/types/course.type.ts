export type CourseLevel = "beginner" | "intermediate" | "advanced";

export interface ApiCourse {
  id: string;
  name: string;
  slug: string;
  description: string;
  longDescription: string;
  category: string;
  level: CourseLevel;
  price: string;
  oldPrice: string | null;
  durationMonths: number;
  lessonsCount: number;
  studentsCount: number;
  imageUrl: string | null;
  previewVideoUrl: string | null;
  isFeatured: boolean;
  rating: string;
  ratingCount: number;
  status: string;
  instructorId: string;
  createdAt: string;
  updatedAt: string;
}

export interface CoursesResponse {
  items: ApiCourse[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface CourseInstructor {
  id: string;
  specialty: string;
  rating: string;
  user: {
    firstName: string;
    lastName: string;
    avatarUrl: string | null;
  };
}

export interface CourseLesson {
  id: string;
  title: string;
  durationMinutes: number;
  order: number;
  videoUrl: string | null;
  isPreview: boolean;
}

export interface CourseModule {
  id: string;
  title: string;
  order: number;
  lessons: CourseLesson[];
}

export interface CourseReview {
  rating: number;
  text: string;
  createdAt: string;
  student: {
    user: {
      firstName: string;
      lastName: string;
      avatarUrl: string | null;
    };
  };
}

export interface CourseDetail extends ApiCourse {
  longDescription: string;
  instructor: CourseInstructor | null;
  modules: CourseModule[];
  reviews: CourseReview[];
}

export type SortKey = "popular" | "newest" | "price-asc" | "price-desc" | "rating";

export interface CourseFilters {
  search: string;
  category: string | null;
  level: CourseLevel | "all";
  priceMin: number | null;
  priceMax: number | null;
  durations: string[];
  sort: SortKey;
}
