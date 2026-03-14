const Contact = () => {
  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-start">
      <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-semibold text-slate-900">Bizimle iletişime geçin</h1>
        <p className="text-sm text-slate-500">
          Demo talebi, fiyatlandırma veya iş birliği için formu doldurun. 24 saat içinde geri dönüş sağlarız.
        </p>
        <div className="space-y-2 text-sm text-slate-600">
          <div>info@baxar.az</div>
          <div>+994 XX XXX XX XX</div>
        </div>
      </section>
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <form className="grid gap-4 text-sm text-slate-600">
          <div>
            <label className="text-xs text-slate-500" htmlFor="name">
              Ad Soyad
            </label>
            <input
              id="name"
              className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-2 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-200"
              placeholder="Adınız ve soyadınız"
            />
          </div>
          <div>
            <label className="text-xs text-slate-500" htmlFor="email">
              E-posta
            </label>
            <input
              id="email"
              type="email"
              className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-2 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-200"
              placeholder="ornek@baxar.az"
            />
          </div>
          <div>
            <label className="text-xs text-slate-500" htmlFor="message">
              Mesaj
            </label>
            <textarea
              id="message"
              rows={5}
              className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-2 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-200"
              placeholder="İhtiyacınızı kısaca yazın"
            />
          </div>
          <button className="rounded-full bg-brand-600 px-6 py-2 text-sm font-semibold text-white shadow-sm hover:bg-brand-700">
            Gönder
          </button>
        </form>
      </section>
    </div>
  );
};

export default Contact;
