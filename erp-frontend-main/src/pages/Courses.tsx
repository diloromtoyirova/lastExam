import { useMemo, useState } from "react";
import PageHero from "../components/ui/PageHero";
import CourseCard from "../components/courses/CourseCard";
import CoursesSidebar from "../components/courses/CoursesSidebar";
import Loader from "../components/ui/Loader";
import { Icon } from "../components/ui/Icon";
import useGetCourses from "../hooks/api/useGetCourses";
import { PAGE_SIZE, durationOptions, sortOptions } from "../data/courses.data";
import type { CourseFilters, CourseLevel } from "../types/course.type";

const initialFilters: CourseFilters = {
  search: "",
  category: null,
  level: "all",
  priceMin: null,
  priceMax: null,
  durations: [],
  sort: "popular",
};

const Courses = () => {
  const { courses, isLoading, isError } = useGetCourses();
  const [filters, setFilters] = useState<CourseFilters>(initialFilters);
  const [priceInputs, setPriceInputs] = useState({ min: "", max: "" });
  const [page, setPage] = useState(1);

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const c of courses) counts.set(c.category, (counts.get(c.category) ?? 0) + 1);
    return [...counts.entries()]
      .map(([value, count]) => ({ value, count }))
      .sort((a, b) => b.count - a.count);
  }, [courses]);

  const filtered = useMemo(() => {
    let list = [...courses];

    if (filters.search.trim()) {
      const q = filters.search.trim().toLowerCase();
      list = list.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q) ||
          c.category.toLowerCase().includes(q),
      );
    }
    if (filters.category) list = list.filter((c) => c.category === filters.category);
    if (filters.level !== "all") list = list.filter((c) => c.level === filters.level);
    if (filters.priceMin !== null)
      list = list.filter((c) => Number(c.price) >= filters.priceMin!);
    if (filters.priceMax !== null)
      list = list.filter((c) => Number(c.price) <= filters.priceMax!);
    if (filters.durations.length) {
      const matchers = durationOptions.filter((d) => filters.durations.includes(d.value));
      list = list.filter((c) => matchers.some((m) => m.match(c.durationMonths)));
    }

    switch (filters.sort) {
      case "newest":
        list.sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
        break;
      case "price-asc":
        list.sort((a, b) => Number(a.price) - Number(b.price));
        break;
      case "price-desc":
        list.sort((a, b) => Number(b.price) - Number(a.price));
        break;
      case "rating":
        list.sort((a, b) => Number(b.rating) - Number(a.rating));
        break;
      default:
        list.sort(
          (a, b) =>
            b.studentsCount - a.studentsCount || Number(b.rating) - Number(a.rating),
        );
    }
    return list;
  }, [courses, filters]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageItems = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  const patch = (p: Partial<CourseFilters>) => {
    setFilters((prev) => ({ ...prev, ...p }));
    setPage(1);
  };

  const toggleCategory = (value: string) =>
    patch({ category: filters.category === value ? null : value });

  const toggleDuration = (value: string) =>
    patch({
      durations: filters.durations.includes(value)
        ? filters.durations.filter((d) => d !== value)
        : [...filters.durations, value],
    });

  const applyPrice = () =>
    patch({
      priceMin: priceInputs.min ? Number(priceInputs.min) : null,
      priceMax: priceInputs.max ? Number(priceInputs.max) : null,
    });

  const reset = () => {
    setFilters(initialFilters);
    setPriceInputs({ min: "", max: "" });
    setPage(1);
  };

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <PageHero
        breadcrumb="Kurslar"
        title="Barcha kurslarimiz"
        subtitle="Zamonaviy online yo'nalishlardan o'zingizga mosini tanlang — barchasi video darslar. Boshlovchidan tortib mutaxassis darajasigacha."
      />

      <section className="py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <label className="relative block w-full sm:max-w-md">
              <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
                <Icon.search />
              </span>
              <input
                type="text"
                value={filters.search}
                onChange={(e) => patch({ search: e.target.value })}
                placeholder="Kurs nomi yoki yo'nalish..."
                className="w-full rounded-lg border border-gray-200 py-2.5 pl-11 pr-4 text-sm placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
              />
            </label>

            <div className="flex items-center gap-x-3">
              <span className="hidden whitespace-nowrap text-sm text-gray-500 sm:inline">
                {filtered.length} ta kurs topildi
              </span>
              <div className="relative">
                <select
                  value={filters.sort}
                  onChange={(e) =>
                    patch({ sort: e.target.value as CourseFilters["sort"] })
                  }
                  className="appearance-none rounded-lg border border-gray-200 py-2.5 pl-4 pr-9 text-sm text-gray-700 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                >
                  {sortOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                  <Icon.chevronDown />
                </span>
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-[260px_1fr]">
            <CoursesSidebar
              filters={filters}
              categories={categories}
              priceInputs={priceInputs}
              onPriceInputChange={(key, value) =>
                setPriceInputs((prev) => ({ ...prev, [key]: value }))
              }
              onToggleCategory={toggleCategory}
              onLevelChange={(value: CourseLevel | "all") => patch({ level: value })}
              onToggleDuration={toggleDuration}
              onApplyPrice={applyPrice}
              onReset={reset}
            />

            <div>
              {isLoading ? (
                <div className="flex h-64 items-center justify-center text-blue-600">
                  <Loader size="lg" />
                </div>
              ) : isError ? (
                <div className="rounded-2xl border border-red-100 bg-red-50 p-10 text-center text-sm text-red-600">
                  Kurslarni yuklashda xatolik yuz berdi.
                </div>
              ) : pageItems.length === 0 ? (
                <div className="rounded-2xl border border-gray-100 bg-gray-50 p-12 text-center text-sm text-gray-500">
                  Tanlangan filtrlar bo'yicha kurs topilmadi.
                </div>
              ) : (
                <>
                  <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                    {pageItems.map((course) => (
                      <CourseCard key={course.id} course={course} />
                    ))}
                  </div>

                  {totalPages > 1 && (
                    <div className="mt-12 flex items-center justify-center gap-x-2">
                      <button
                        disabled={currentPage === 1}
                        onClick={() => setPage((p) => Math.max(1, p - 1))}
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-400 transition-colors hover:text-gray-700 disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <Icon.arrowLeft />
                      </button>
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                        (p) => (
                          <button
                            key={p}
                            onClick={() => setPage(p)}
                            className={`flex h-9 w-9 items-center justify-center rounded-lg text-sm font-medium transition-colors ${
                              p === currentPage
                                ? "bg-blue-600 text-white"
                                : "border border-gray-200 bg-white text-gray-600 hover:bg-gray-50"
                            }`}
                          >
                            {p}
                          </button>
                        ),
                      )}
                      <button
                        disabled={currentPage === totalPages}
                        onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-400 transition-colors hover:text-gray-700 disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <Icon.arrowRight />
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Courses;
