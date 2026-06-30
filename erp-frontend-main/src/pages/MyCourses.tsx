import { Link } from "react-router-dom";
import { Icon } from "../components/ui/Icon";
import {
  activeCourses,
  completedCourses,
  myCoursesStats,
} from "../data/dashboard.data";

const MyCourses = () => {
  const inProgress = activeCourses.slice(0, 3);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Mening online kurslarim
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Yozilgan barcha online kurslaringiz, progress va sertifikatlaringiz.
          </p>
        </div>
        <Link
          to="/courses"
          className="inline-flex shrink-0 items-center gap-x-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700"
        >
          <span className="text-lg leading-none">+</span> Yangi kurs olish
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {myCoursesStats.map((stat) => {
          const IconComponent = Icon[stat.icon];
          return (
            <div
              key={stat.label}
              className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
            >
              <span
                className={`flex h-10 w-10 items-center justify-center rounded-xl ${stat.color}`}
              >
                <IconComponent />
              </span>
              <p className="mt-4 text-3xl font-bold text-gray-900">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-gray-500">{stat.label}</p>
            </div>
          );
        })}
      </div>

      <div>
        <h2 className="text-lg font-bold text-gray-900">
          Davom etayotgan kurslar ({inProgress.length})
        </h2>
        <div className="mt-4 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {inProgress.map((course) => (
            <div
              key={course.title}
              className="flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm"
            >
              <div className="relative">
                <img
                  src={course.image}
                  alt={course.title}
                  className="h-40 w-full object-cover"
                />
                <span
                  className={`absolute left-3 top-3 rounded-md bg-white px-2.5 py-1 text-xs font-semibold ${course.categoryColor}`}
                >
                  {course.category}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-base font-semibold text-gray-900">
                  {course.title}
                </h3>
                <div className="mt-2 flex items-center gap-x-2 text-sm text-gray-500">
                  <img
                    src={course.teacherPhoto}
                    alt={course.teacher}
                    className="h-5 w-5 rounded-full"
                  />
                  {course.teacher}
                </div>

                <div className="mt-4 flex items-center justify-between text-xs">
                  <span className="text-gray-500">
                    {course.completedLessons} / {course.totalLessons} dars
                  </span>
                  <span className="font-semibold text-blue-600">
                    {course.progress}%
                  </span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-gray-100">
                  <div
                    className={`h-full rounded-full ${course.progressColor}`}
                    style={{ width: `${course.progress}%` }}
                  />
                </div>

                <button className="mt-5 flex w-full items-center justify-center gap-x-2 rounded-lg bg-blue-600 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700">
                  <Icon.play /> Davom ettirish
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-lg font-bold text-gray-900">
          Tugallangan kurslar ({completedCourses.length})
        </h2>
        <div className="mt-4 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {completedCourses.map((course) => (
            <div
              key={course.title}
              className="flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm"
            >
              <div className="relative">
                <img
                  src={course.image}
                  alt={course.title}
                  className="h-40 w-full object-cover"
                />
                <span className="absolute left-3 top-3 rounded-md bg-gray-900/80 px-2.5 py-1 text-xs font-semibold text-white">
                  Tugallangan
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-base font-semibold text-gray-900">
                  {course.title}
                </h3>
                <div className="mt-2 flex items-center gap-x-2 text-sm text-gray-500">
                  <img
                    src={course.teacherPhoto}
                    alt={course.teacher}
                    className="h-5 w-5 rounded-full"
                  />
                  {course.teacher}
                </div>

                <p className="mt-4 text-sm text-gray-500">
                  Yakuniy natija:{" "}
                  <span className="font-semibold text-emerald-600">
                    {course.finalScore}% ({course.grade})
                  </span>
                </p>

                <button className="mt-5 flex w-full items-center justify-center gap-x-2 rounded-lg bg-emerald-500 py-2.5 text-sm font-medium text-white transition-colors hover:bg-emerald-600">
                  <Icon.award /> Sertifikatni yuklash
                </button>
              </div>
            </div>
          ))}

          <Link
            to="/courses"
            className="flex min-h-[280px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-200 p-6 text-center transition-colors hover:border-blue-300 hover:bg-blue-50/30"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-2xl text-blue-600">
              +
            </span>
            <p className="mt-4 text-base font-semibold text-gray-900">
              Yangi online kurs olish
            </p>
            <p className="mt-1.5 max-w-[220px] text-sm text-gray-500">
              Katalogdan kurs tanlang va darrov o'qishni boshlang.
            </p>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MyCourses;
