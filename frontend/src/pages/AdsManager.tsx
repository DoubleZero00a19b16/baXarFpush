import { ads } from "../data/mockData";

const AdsManager = () => {
  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-slate-900">Ads Yönetimi</h1>
            <p className="text-sm text-slate-500">Banner ve video reklamlarını yönetin.</p>
          </div>
          <button className="rounded-full bg-brand-600 px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-brand-700">
            Yeni Reklam Ekle
          </button>
        </div>
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          {ads.map((ad) => (
            <article key={ad.id} className="rounded-2xl border border-slate-200 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-base font-semibold text-slate-900">{ad.title}</h2>
                  <p className="text-xs text-slate-500">{ad.format.toUpperCase()}</p>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    ad.status === "active" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"
                  }`}
                >
                  {ad.status}
                </span>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-slate-600">
                <div>
                  <div className="text-xs text-slate-500">Gösterim</div>
                  <div className="font-semibold text-slate-900">{ad.impressions}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">CTR</div>
                  <div className="font-semibold text-slate-900">%{ad.ctr}</div>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <button className="rounded-full border border-slate-200 px-4 py-1 text-xs font-semibold text-slate-600 hover:border-brand-300">
                  Düzenle
                </button>
                <button className="rounded-full border border-slate-200 px-4 py-1 text-xs font-semibold text-slate-600 hover:border-brand-300">
                  Atama
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-base font-semibold text-slate-900">Reklam Yükle</h2>
          <form className="mt-4 grid gap-4 text-sm text-slate-600">
            <div>
              <label className="text-xs text-slate-500" htmlFor="ad-title">
                Reklam başlığı
              </label>
              <input
                id="ad-title"
                className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-2 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-200"
                placeholder="Örn: Yaz Kampanyası"
              />
            </div>
            <div>
              <label className="text-xs text-slate-500" htmlFor="ad-format">
                Format
              </label>
              <select
                id="ad-format"
                className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-2 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-200"
              >
                <option>Banner</option>
                <option>Video</option>
              </select>
            </div>
            <div className="rounded-xl border border-dashed border-slate-300 p-6 text-center text-xs text-slate-500">
              Dosyaları sürükle & bırak veya tıklayarak yükle
            </div>
            <button className="rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white hover:bg-slate-800">
              Taslak Oluştur
            </button>
          </form>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-base font-semibold text-slate-900">Rotasyon Planı</h2>
          <div className="mt-4 space-y-4 text-sm text-slate-600">
            <div className="rounded-xl bg-slate-50 p-4">
              <div className="font-semibold text-slate-900">Prime Time</div>
              <div className="mt-2 text-xs text-slate-500">18:00 - 21:00</div>
              <div className="mt-3 flex flex-wrap gap-2">
                <span className="rounded-full bg-brand-100 px-3 py-1 text-xs text-brand-700">Teknoloji Haftası</span>
                <span className="rounded-full bg-brand-100 px-3 py-1 text-xs text-brand-700">Sinema Biletleri</span>
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 p-4">
              <div className="font-semibold text-slate-900">Hafta Sonu</div>
              <div className="mt-2 text-xs text-slate-500">12:00 - 18:00</div>
              <div className="mt-3 flex flex-wrap gap-2">
                <span className="rounded-full bg-brand-100 px-3 py-1 text-xs text-brand-700">Gurme Lezzetler</span>
                <span className="rounded-full bg-brand-100 px-3 py-1 text-xs text-brand-700">Yeni Sezon Moda</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AdsManager;
