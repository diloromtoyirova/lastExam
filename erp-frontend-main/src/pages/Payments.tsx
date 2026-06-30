import { Link } from "react-router-dom";
import { Icon } from "../components/ui/Icon";
import {
  paymentHistory,
  paymentMethods,
  paymentsStats,
} from "../data/dashboard.data";

const Payments = () => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Mening to'lovlarim
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Sotib olingan kurslar va to'lov tarixi. Har bir kurs — bir martalik
            to'lov, umrbod kirish.
          </p>
        </div>
        <Link
          to="/courses"
          className="inline-flex shrink-0 items-center gap-x-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700"
        >
          <span className="text-lg leading-none">+</span> Yangi kurs olish
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {paymentsStats.map((stat) => {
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

      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="border-b border-gray-100 px-6 py-5">
            <h2 className="text-base font-bold text-gray-900">To'lov tarixi</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left">
              <thead>
                <tr className="border-b border-gray-100 text-xs font-semibold uppercase tracking-wide text-gray-400">
                  <th className="px-6 py-3.5">Sana</th>
                  <th className="px-6 py-3.5">Kurs</th>
                  <th className="px-6 py-3.5">Summa</th>
                  <th className="px-6 py-3.5">Usul</th>
                  <th className="px-6 py-3.5">Holat</th>
                  <th className="px-6 py-3.5">Chek</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {paymentHistory.map((p) => (
                  <tr key={p.course} className="text-sm hover:bg-gray-50/60">
                    <td className="px-6 py-4 text-gray-500">{p.date}</td>
                    <td className="px-6 py-4 font-semibold text-gray-900">
                      {p.course}
                    </td>
                    <td className="px-6 py-4 text-gray-700">
                      {p.amount.toLocaleString("ru-RU")}
                    </td>
                    <td className="px-6 py-4 text-gray-500">{p.method}</td>
                    <td className="px-6 py-4">
                      <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-600">
                        To'langan
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button className="flex items-center gap-x-1.5 text-xs font-medium text-gray-500 transition-colors hover:text-blue-600">
                        <Icon.download /> PDF
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <h2 className="text-base font-bold text-gray-900">To'lov usuli</h2>

            <div className="mt-4 flex items-center gap-x-3 rounded-xl border border-gray-100 bg-gray-50 px-4 py-3">
              <span className="flex h-8 items-center rounded bg-blue-600 px-2 text-xs font-bold italic text-white">
                VISA
              </span>
              <div>
                <p className="text-sm font-semibold tracking-wider text-gray-900">
                  •••• •••• •••• 4242
                </p>
                <p className="text-xs text-gray-400">Amal qiladi: 08/27</p>
              </div>
            </div>

            <button className="mt-3 w-full rounded-lg border border-gray-200 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50">
              Kartani o'zgartirish
            </button>

            <div className="mt-4 flex flex-wrap gap-2">
              {paymentMethods.map((m) => (
                <span
                  key={m}
                  className="rounded-md bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-600"
                >
                  {m}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-6">
            <h3 className="text-base font-bold text-gray-900">
              Yana kurs qo'shing
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              Katalogdan yangi kurs tanlang — to'lovdan so'ng darrov kirish
              ochiladi.
            </p>
            <Link
              to="/courses"
              className="mt-4 block w-full rounded-lg bg-blue-600 py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              Kurslar katalogi
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payments;
