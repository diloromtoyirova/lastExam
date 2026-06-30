import { Link } from "react-router-dom";
import { Icon } from "../components/ui/Icon";
import {
  accountStatus,
  personalInfo,
  professionalInfo,
  profile,
  profileCourses,
  profileStats,
} from "../data/dashboard.data";

const InfoCard = ({
  title,
  rows,
  footer,
}: {
  title: string;
  rows: { label: string; value: string }[];
  footer?: React.ReactNode;
}) => (
  <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
    <h2 className="text-lg font-bold text-gray-900">{title}</h2>
    <dl className="mt-5 divide-y divide-gray-50">
      {rows.map((row) => (
        <div
          key={row.label}
          className="flex items-center justify-between gap-4 py-3 text-sm"
        >
          <dt className="text-gray-500">{row.label}</dt>
          <dd className="text-right font-medium text-gray-900">{row.value}</dd>
        </div>
      ))}
    </dl>
    {footer}
  </div>
);

const Profile = () => {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 to-indigo-50/60 p-6 shadow-sm">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-4">
            <img
              src={profile.photo}
              alt={`${profile.firstName} ${profile.lastName}`}
              className="h-20 w-20 rounded-full object-cover ring-4 ring-white"
            />
            <div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <h1 className="text-xl font-bold text-gray-900">
                  {profile.firstName} {profile.lastName}
                </h1>
                <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
                  Aktiv
                </span>
              </div>
              <p className="mt-1 text-sm text-gray-500">
                Talaba ID: <span className="font-semibold text-gray-700">{profile.studentId}</span>{" "}
                · {profile.joinedText}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm text-gray-600">
                <span className="flex items-center gap-x-1.5">
                  <span className="text-gray-400">
                    <Icon.mail />
                  </span>
                  {profile.email}
                </span>
                <span className="flex items-center gap-x-1.5">
                  <span className="text-gray-400">
                    <Icon.phone />
                  </span>
                  {profile.phone}
                </span>
                <span className="flex items-center gap-x-1.5">
                  <span className="text-gray-400">
                    <Icon.location />
                  </span>
                  {profile.location}
                </span>
              </div>
            </div>
          </div>

          <button className="inline-flex shrink-0 items-center gap-x-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700">
            <Icon.edit /> Profilni tahrirlash
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {profileStats.map((stat) => {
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

      <div className="grid gap-6 lg:grid-cols-2">
        <InfoCard title="Shaxsiy ma'lumotlar" rows={personalInfo} />
        <InfoCard
          title="Kasbiy ma'lumotlar"
          rows={professionalInfo}
          footer={
            <div className="mt-4 flex items-start gap-x-2.5 rounded-xl bg-blue-50 px-4 py-3 text-sm text-blue-700">
              <span className="mt-0.5 shrink-0">
                <Icon.info />
              </span>
              Olgan sertifikatlaringizni LinkedIn profilingizga qo'shing — ish
              beruvchilar e'tiboriga tushasiz.
            </div>
          }
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-gray-900">Mening kurslarim</h2>
            <Link
              to="/dashboard/courses"
              className="text-sm font-medium text-blue-600 hover:underline"
            >
              Hammasi →
            </Link>
          </div>
          <ul className="mt-4 divide-y divide-gray-50">
            {profileCourses.map((course) => (
              <li
                key={course.title}
                className="flex items-center justify-between gap-4 py-3.5"
              >
                <div>
                  <p className="text-sm font-semibold text-gray-900">
                    {course.title}
                  </p>
                  <p className="mt-0.5 text-xs text-gray-500">
                    Mentor: {course.mentor} · {course.progress}%
                  </p>
                </div>
                {course.status === "completed" ? (
                  <span className="shrink-0 rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">
                    Tugallangan
                  </span>
                ) : (
                  <span className="shrink-0 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-600">
                    Davom etmoqda
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-gray-900">Hisob holati</h2>
          <dl className="mt-5 divide-y divide-gray-50">
            <div className="flex items-center justify-between gap-4 py-3 text-sm">
              <dt className="text-gray-500">Holat</dt>
              <dd>
                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-600">
                  Aktiv
                </span>
              </dd>
            </div>
            {accountStatus.map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between gap-4 py-3 text-sm"
              >
                <dt className="text-gray-500">{row.label}</dt>
                <dd className="text-right font-medium text-gray-900">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link
              to="/dashboard/payments"
              className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
            >
              To'lovlar tarixi
            </Link>
            <button className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50">
              Sozlamalar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
