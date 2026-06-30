import { Icon } from "../components/ui/Icon";
import { certificates } from "../data/dashboard.data";

const Certificates = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Sertifikatlarim</h1>
        <p className="mt-1 text-sm text-gray-500">
          Tugatilgan kurslar bo'yicha olingan raqamli sertifikatlar.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {certificates.map((cert) =>
          cert.earned ? (
            <div
              key={cert.title}
              className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm"
            >
              <div className="bg-gradient-to-b from-blue-50 to-indigo-50/50 px-6 py-8 text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-white">
                  <Icon.award />
                </span>
                <p className="mt-3 text-xs font-semibold uppercase tracking-widest text-blue-600">
                  Sertifikat
                </p>
                <h3 className="mt-1 text-lg font-bold text-gray-900">
                  {cert.title}
                </h3>
                <p className="mt-1 text-sm text-gray-500">{cert.student}</p>
              </div>

              <div className="p-6">
                <dl className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <dt className="text-gray-500">Berilgan sana</dt>
                    <dd className="font-medium text-gray-900">
                      {cert.issuedDate}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-gray-500">Yakuniy natija</dt>
                    <dd className="font-semibold text-emerald-600">
                      {cert.finalScore}% ({cert.grade})
                    </dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-gray-500">ID</dt>
                    <dd className="font-medium text-gray-900">{cert.certId}</dd>
                  </div>
                </dl>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  <button className="rounded-lg border border-gray-200 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50">
                    Ko'rish
                  </button>
                  <button className="flex items-center justify-center gap-x-2 rounded-lg bg-blue-600 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700">
                    <Icon.download /> Yuklash
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div
              key={cert.title}
              className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
            >
              <div className="bg-gray-50 px-6 py-8 text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gray-200 text-gray-400">
                  <Icon.lock />
                </span>
                <p className="mt-3 text-xs font-semibold uppercase tracking-widest text-gray-400">
                  Hali olinmagan
                </p>
                <h3 className="mt-1 text-lg font-bold text-gray-900">
                  {cert.title}
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Kursni tugatib oling
                </p>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Progress</span>
                  <span className="font-semibold text-gray-900">
                    {cert.progress}%
                  </span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-gray-100">
                  <div
                    className="h-full rounded-full bg-blue-600"
                    style={{ width: `${cert.progress}%` }}
                  />
                </div>

                <button className="mt-5 w-full rounded-lg bg-blue-600 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700">
                  Davom ettirish
                </button>
              </div>
            </div>
          ),
        )}
      </div>
    </div>
  );
};

export default Certificates;
