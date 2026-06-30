import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Icon } from "../components/ui/Icon";
import Loader from "../components/ui/Loader";
import CourseCard from "../components/courses/CourseCard";
import useGetCourses, { useGetCourse } from "../hooks/api/useGetCourses";
import {
  audienceList,
  categoryLabel,
  learnFallback,
  levelLabels,
  requiredSkills,
} from "../data/courses.data";
import { formatPrice } from "../utils/format";

const fallbackImg =
  "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=900&h=560&fit=crop";

const tabs = ["Tavsif", "Dastur", "O'qituvchi", "Sharhlar"] as const;
type Tab = (typeof tabs)[number];

const CourseDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const { course, isLoading, isError } = useGetCourse(slug);
  const { courses } = useGetCourses();
  const [tab, setTab] = useState<Tab>("Tavsif");

  const lessonsTotal = useMemo(
    () =>
      course?.modules?.reduce((sum, m) => sum + (m.lessons?.length ?? 0), 0) ??
      0,
    [course],
  );

  const learnItems = useMemo(() => {
    if (!course) return learnFallback;
    const titles = course.modules.flatMap((m) => m.lessons.map((l) => l.title));
    return titles.length >= 4 ? titles.slice(0, 8) : learnFallback;
  }, [course]);

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-blue-600">
        <Loader size="lg" />
      </div>
    );
  }

  if (isError || !course) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="text-2xl font-bold text-gray-900">Kurs topilmadi</h1>
        <Link
          to="/courses"
          className="mt-4 inline-block text-sm font-medium text-blue-600 hover:underline"
        >
          ← Kurslarga qaytish
        </Link>
      </div>
    );
  }

  const instructorName = course.instructor
    ? `${course.instructor.user.firstName} ${course.instructor.user.lastName}`
    : "O'qituvchi";

  const related = courses
    .filter((c) => c.slug !== course.slug && c.category === course.category)
    .concat(
      courses.filter((c) => c.slug !== course.slug && c.category !== course.category),
    )
    .slice(0, 4);

  const features = [
    `${lessonsTotal || course.lessonsCount || 24} ta video dars`,
    "5 ta amaliy loyiha",
    "Sertifikat",
    "Mentor bilan aloqa",
    "Bo'lib to'lash mumkin",
  ];

  const courseInfo: { label: string; value: string; accent?: boolean }[] = [
    { label: "Format", value: "100% online" },
    { label: "Boshlanish", value: "Hoziroq", accent: true },
    { label: "Daraja", value: levelLabels[course.level] },
    { label: "Davomiyligi", value: `${course.durationMonths} oy` },
    { label: "Sertifikat", value: "Ha" },
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <div className="relative overflow-hidden bg-gray-950">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-110 bg-linear-to-br from-blue-700 via-indigo-700 to-violet-700" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-[1fr_380px] lg:gap-10">
            <div className="pt-12 text-white lg:col-start-1 lg:row-start-1 lg:min-h-90">
              <nav className="flex flex-wrap items-center gap-x-2 text-sm text-blue-100">
                <Link to="/" className="hover:text-white">
                  Bosh sahifa
                </Link>
                <span className="opacity-60">›</span>
                <Link to="/courses" className="hover:text-white">
                  Kurslar
                </Link>
                <span className="opacity-60">›</span>
                <span className="font-medium text-white">{course.name}</span>
              </nav>

              <div className="mt-6 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-blue-500/40 px-3 py-1 text-xs font-medium">
                  {categoryLabel(course.category)}
                </span>
                <span className="rounded-full bg-emerald-500/80 px-3 py-1 text-xs font-medium">
                  {levelLabels[course.level]}
                </span>
              </div>

              <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl">
                {course.name}
              </h1>
              <p className="mt-4 max-w-2xl text-blue-100">{course.description}</p>

              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-blue-50">
                <span className="flex items-center gap-x-1.5">
                  <Icon.star />
                  <span className="font-semibold">
                    {Number(course.rating).toFixed(1)}
                  </span>
                  ({course.ratingCount} sharh)
                </span>
                <span className="flex items-center gap-x-1.5">
                  <Icon.user /> {course.studentsCount} talaba
                </span>
                <span className="flex items-center gap-x-1.5">
                  <Icon.clock /> {course.durationMonths} oy davom etadi
                </span>
                <span className="flex items-center gap-x-1.5">
                  <Icon.book /> O'zbek tilida
                </span>
              </div>

              <div className="mt-6 flex items-center gap-x-3 border-t border-white/20 pt-6">
                <img
                  src={
                    course.instructor?.user.avatarUrl ||
                    `https://i.pravatar.cc/80?u=${course.instructorId}`
                  }
                  alt={instructorName}
                  className="h-11 w-11 rounded-full ring-2 ring-white/40"
                />
                <div>
                  <p className="text-xs text-blue-100">O'qituvchi</p>
                  <p className="text-sm font-semibold">
                    {instructorName}
                    {course.instructor && ` — ${course.instructor.specialty}`}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 space-y-5 pb-20 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:pt-12">
              <div className="overflow-hidden rounded-2xl bg-white text-gray-900 shadow-2xl">
                <img
                  src={course.imageUrl || fallbackImg}
                  alt={course.name}
                  className="h-44 w-full object-cover"
                />
                <div className="p-6">
                  <div className="flex items-end gap-x-3">
                    <span className="text-3xl font-bold">
                      {formatPrice(course.price)}
                    </span>
                    {course.oldPrice && (
                      <span className="pb-1 text-sm text-gray-400 line-through">
                        {formatPrice(course.oldPrice)}
                      </span>
                    )}
                  </div>

                  <ul className="mt-5 space-y-3 border-t border-gray-100 pt-5 text-sm">
                    {features.map((f) => (
                      <li key={f} className="flex items-center gap-x-2.5">
                        <span className="text-emerald-500">
                          <Icon.check />
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 space-y-2.5">
                    <Link
                      to="/register"
                      className="block w-full rounded-lg bg-blue-600 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-blue-700"
                    >
                      Ro'yxatdan o'tish
                    </Link>
                    <Link
                      to="/contact"
                      className="block w-full rounded-lg border border-gray-200 py-3 text-center text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-50"
                    >
                      Bepul konsultatsiya
                    </Link>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-white p-5 text-gray-900 shadow-sm">
                <h3 className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                  Talab qilinadigan ko'nikmalar
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {requiredSkills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-600"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl bg-white p-5 text-gray-900 shadow-sm">
                <h3 className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                  Kurs ma'lumotlari
                </h3>
                <dl className="mt-4 space-y-3 text-sm">
                  {courseInfo.map((row) => (
                    <div
                      key={row.label}
                      className="flex items-center justify-between"
                    >
                      <dt className="text-gray-500">{row.label}</dt>
                      <dd
                        className={`font-semibold ${
                          row.accent ? "text-emerald-600" : "text-gray-900"
                        }`}
                      >
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
                <Link
                  to="/register"
                  className="mt-5 block w-full rounded-lg bg-blue-600 py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-blue-700"
                >
                  Hoziroq boshlash
                </Link>
              </div>
            </div>

            <div className="pb-20 pt-10 text-gray-300 lg:col-start-1 lg:row-start-2">
              <div className="flex items-center gap-x-7 border-b border-white/10">
                {tabs.map((t) => (
                  <button
                    key={t}
                    onClick={() => setTab(t)}
                    className={`-mb-px border-b-2 pb-3 text-sm font-medium transition-colors ${
                      tab === t
                        ? "border-blue-500 text-white"
                        : "border-transparent text-gray-400 hover:text-gray-200"
                    }`}
                  >
                    {t === "Sharhlar" ? `Sharhlar (${course.ratingCount})` : t}
                  </button>
                ))}
              </div>

              <div className="mt-8">
                {tab === "Tavsif" && (
                  <div>
                    <h2 className="text-xl font-bold text-white">Kurs haqida</h2>
                    <div className="mt-4 space-y-4 leading-relaxed text-gray-400">
                      {(course.longDescription || course.description)
                        .split(/\n{2,}/)
                        .map((p, i) => (
                          <p key={i}>{p.trim()}</p>
                        ))}
                    </div>

                    <h3 className="mt-10 text-lg font-bold text-white">
                      Nimalarni o'rganasiz?
                    </h3>
                    <div className="mt-4 rounded-2xl bg-white p-6 text-gray-700">
                      <ul className="grid gap-x-8 gap-y-3.5 sm:grid-cols-2">
                        {learnItems.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-x-2.5 text-sm"
                          >
                            <span className="mt-0.5 text-emerald-500">
                              <Icon.check />
                            </span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <h3 className="mt-10 text-lg font-bold text-white">
                      Kim uchun?
                    </h3>
                    <ul className="mt-4 space-y-2.5">
                      {audienceList.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-x-2.5 text-sm text-gray-400"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {tab === "Dastur" && (
                  <div>
                    <h2 className="text-xl font-bold text-white">Kurs dasturi</h2>
                    <div className="mt-5 space-y-3">
                      {course.modules.length === 0 && (
                        <p className="text-sm text-gray-500">
                          Dastur tez orada qo'shiladi.
                        </p>
                      )}
                      {course.modules.map((m) => (
                        <div
                          key={m.id}
                          className="overflow-hidden rounded-xl border border-white/10 bg-white/5"
                        >
                          <div className="flex items-center justify-between px-5 py-3.5">
                            <span className="text-sm font-semibold text-white">
                              {m.title}
                            </span>
                            <span className="text-xs text-gray-400">
                              {m.lessons.length} dars
                            </span>
                          </div>
                          <ul className="divide-y divide-white/5 border-t border-white/10">
                            {m.lessons.map((l) => (
                              <li
                                key={l.id}
                                className="flex items-center justify-between px-5 py-3 text-sm text-gray-300"
                              >
                                <span className="flex items-center gap-x-2.5">
                                  <span className="text-blue-400">
                                    <Icon.play />
                                  </span>
                                  {l.title}
                                  {l.isPreview && (
                                    <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-[10px] font-medium text-emerald-400">
                                      Bepul
                                    </span>
                                  )}
                                </span>
                                <span className="text-xs text-gray-500">
                                  {l.durationMinutes} daq
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {tab === "O'qituvchi" && (
                  <div className="rounded-2xl bg-white/5 p-6">
                    <div className="flex items-center gap-x-4">
                      <img
                        src={
                          course.instructor?.user.avatarUrl ||
                          `https://i.pravatar.cc/120?u=${course.instructorId}`
                        }
                        alt={instructorName}
                        className="h-16 w-16 rounded-full"
                      />
                      <div>
                        <p className="text-lg font-semibold text-white">
                          {instructorName}
                        </p>
                        <p className="text-sm text-gray-400">
                          {course.instructor?.specialty}
                        </p>
                        <p className="mt-1 flex items-center gap-x-1 text-sm text-yellow-400">
                          <Icon.star />
                          {Number(course.instructor?.rating ?? 0).toFixed(1)}
                        </p>
                      </div>
                    </div>
                    <p className="mt-5 text-sm leading-relaxed text-gray-400">
                      Sohada ko'p yillik amaliy tajribaga ega mutaxassis. Real
                      loyihalar asosida zamonaviy va tushunarli dars beradi.
                    </p>
                  </div>
                )}

                {tab === "Sharhlar" && (
                  <div className="space-y-5">
                    {course.reviews.length === 0 && (
                      <p className="text-sm text-gray-500">
                        Hozircha sharhlar yo'q.
                      </p>
                    )}
                    {course.reviews.map((r, i) => (
                      <div key={i} className="rounded-2xl bg-white/5 p-5">
                        <div className="flex items-center gap-x-3">
                          <img
                            src={
                              r.student.user.avatarUrl ||
                              `https://i.pravatar.cc/80?u=${i}`
                            }
                            alt={r.student.user.firstName}
                            className="h-9 w-9 rounded-full"
                          />
                          <div>
                            <p className="text-sm font-semibold text-white">
                              {r.student.user.firstName} {r.student.user.lastName}
                            </p>
                            <p className="flex items-center gap-x-0.5 text-yellow-400">
                              {Array.from({ length: r.rating }).map((_, s) => (
                                <Icon.star key={s} />
                              ))}
                            </p>
                          </div>
                        </div>
                        <p className="mt-3 text-sm leading-relaxed text-gray-300">
                          {r.text}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="bg-gray-50 py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-gray-900">O'xshash kurslar</h2>
            <p className="mt-2 text-sm text-gray-500">
              Bu kursni o'rganganlar quyidagilarni ham yoqtirdi.
            </p>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((c) => (
                <CourseCard key={c.id} course={c} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default CourseDetail;
