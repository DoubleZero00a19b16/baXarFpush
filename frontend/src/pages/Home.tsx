import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="space-y-16">
      <section className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div className="space-y-6">
          <div className="inline-flex items-center rounded-full bg-brand-50 px-4 py-2 text-xs font-semibold text-brand-700">
            AI + SLAM tabanlı robot reklam platformu
          </div>
          <h1 className="text-4xl font-semibold leading-tight text-slate-900 sm:text-5xl">
            Mall içinde hareket eden reklam robotları için gerçek zamanlı analitik
          </h1>
          <p className="text-base text-slate-600 sm:text-lg">
            Baxar, robotların ziyaretçi demografisi ve reklam etkileşimini canlı izleyebildiğiniz,
            kampanyaları hızla optimize edebildiğiniz modern bir kontrol merkezidir.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/dashboard"
              className="rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700"
            >
              Dashboard'u Gör
            </Link>
            <Link
              to="/contact"
              className="rounded-full border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-700 hover:border-brand-300"
            >
              Demo Talep Et
            </Link>
          </div>
          <div className="flex flex-wrap gap-6 text-sm text-slate-500">
            <div>
              <div className="text-lg font-semibold text-slate-900">24/7</div>
              <div>Canlı izleme</div>
            </div>
            <div>
              <div className="text-lg font-semibold text-slate-900">12+</div>
              <div>Aktif kampanya</div>
            </div>
            <div>
              <div className="text-lg font-semibold text-slate-900">%18</div>
              <div>Etkileşim artışı</div>
            </div>
          </div>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="space-y-4">
            <div className="rounded-2xl bg-slate-900 p-6 text-white">
              <div className="text-xs uppercase tracking-[0.2em] text-slate-300">Canlı Durum</div>
              <div className="mt-3 text-2xl font-semibold">Robots Online: 3</div>
              <div className="mt-2 text-sm text-slate-300">Güncel geri bildirim ve yoğunluk sinyali</div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 p-4">
                <div className="text-xs text-slate-500">Kadın / Erkek</div>
                <div className="mt-2 text-lg font-semibold text-slate-900">54% / 42%</div>
              </div>
              <div className="rounded-2xl border border-slate-200 p-4">
                <div className="text-xs text-slate-500">Ort. İzleme</div>
                <div className="mt-2 text-lg font-semibold text-slate-900">18 sn</div>
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 p-4 text-sm text-slate-600">
              Haftalık performans, robot başına en iyi saat dilimleri ve reklam rotasyonu tek ekranda.
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        {[
          {
            title: "Gerçek zamanlı takip",
            description: "Robotlarınızın anlık konumunu ve pil durumunu tek bakışta görün."
          },
          {
            title: "Demografik analiz",
            description: "Yaş, cinsiyet ve yoğunluk bilgileriyle hedeflemenizi güçlendirin."
          },
          {
            title: "Reklam optimizasyonu",
            description: "Banner ve video rotasyonlarını performansa göre yönetin."
          }
        ].map((item) => (
          <div key={item.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
            <p className="mt-2 text-sm text-slate-600">{item.description}</p>
          </div>
        ))}
      </section>

      <section className="rounded-3xl bg-slate-900 p-8 text-white sm:p-12">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <h2 className="text-3xl font-semibold">Sponsor ve AR entegrasyonlarıyla hazır altyapı</h2>
            <p className="mt-3 text-sm text-slate-200">
              Marka partnerleri için logo alanları, etkileşimli AR içerik akışı ve alışveriş merkezi yönlendirmeleri
              aynı deneyimin içinde birleşir.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 text-center text-xs text-slate-300">
            <div className="rounded-2xl border border-slate-700 p-4">Sponsor Logo 1</div>
            <div className="rounded-2xl border border-slate-700 p-4">Sponsor Logo 2</div>
            <div className="rounded-2xl border border-slate-700 p-4">Sponsor Logo 3</div>
            <div className="rounded-2xl border border-slate-700 p-4">Sponsor Logo 4</div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
