import { Icon } from "../components/ui/Icon";
import { resultsStats, testResults } from "../data/dashboard.data";

const Results = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Natijalarim</h1>
        <p className="mt-1 text-sm text-gray-500">
          Kurs testlari va amaliy topshiriqlar bo'yicha natijalaringiz.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {resultsStats.map((stat) => {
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

      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="border-b border-gray-100 px-6 py-5">
          <h2 className="text-base font-bold text-gray-900">
            Test va topshiriq natijalari
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left">
            <thead>
              <tr className="border-b border-gray-100 text-xs font-semibold uppercase tracking-wide text-gray-400">
                <th className="px-6 py-3.5">Test / topshiriq</th>
                <th className="px-6 py-3.5">Kurs</th>
                <th className="px-6 py-3.5">Sana</th>
                <th className="px-6 py-3.5">Natija</th>
                <th className="px-6 py-3.5">Holat</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {testResults.map((r) => (
                <tr key={r.title} className="text-sm hover:bg-gray-50/60">
                  <td className="px-6 py-4 font-semibold text-gray-900">
                    {r.title}
                  </td>
                  <td className="px-6 py-4 text-gray-500">{r.course}</td>
                  <td className="px-6 py-4 text-gray-500">{r.date}</td>
                  <td
                    className={`px-6 py-4 font-semibold ${
                      r.score >= 70 ? "text-emerald-600" : "text-orange-500"
                    }`}
                  >
                    {r.score}%
                  </td>
                  <td className="px-6 py-4">
                    {r.status === "passed" ? (
                      <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-600">
                        O'tdi
                      </span>
                    ) : (
                      <span className="rounded-full bg-orange-50 px-2.5 py-1 text-xs font-medium text-orange-500">
                        Qayta topshirish mumkin
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Results;
