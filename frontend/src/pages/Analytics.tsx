import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, PieChart, Pie, Cell } from "recharts";
import { ageDistribution, genderDistribution } from "../data/mockData";

const palette = ["#2b7fff", "#59a2ff", "#85b8ff"];

const Analytics = () => {
  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-slate-900">Analytics</h1>
            <p className="text-sm text-slate-500">Demografik eğilimleri ve etkileşimleri inceleyin.</p>
          </div>
          <button className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 hover:border-brand-300">
            Rapor indir
          </button>
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
            <div className="text-xs text-slate-500">En yoğun saat</div>
            <div className="mt-2 text-lg font-semibold text-slate-900">18:00 - 21:00</div>
          </div>
          <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
            <div className="text-xs text-slate-500">En yüksek dönüşüm</div>
            <div className="mt-2 text-lg font-semibold text-slate-900">%5.1 CTR</div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-base font-semibold text-slate-900">Yaş Dağılımı</h2>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ageDistribution}>
                <XAxis dataKey="group" tickLine={false} axisLine={false} fontSize={12} />
                <Tooltip cursor={{ fill: "#eef6ff" }} />
                <Bar dataKey="value" fill="#2b7fff" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-base font-semibold text-slate-900">Cinsiyet Dağılımı</h2>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={genderDistribution} dataKey="value" innerRadius={55} outerRadius={90} paddingAngle={4}>
                  {genderDistribution.map((entry, index) => (
                    <Cell key={entry.label} fill={palette[index % palette.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-500">
            {genderDistribution.map((entry, index) => (
              <div key={entry.label} className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: palette[index % palette.length] }} />
                {entry.label}: {entry.value}%
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-base font-semibold text-slate-900">Öneriler</h2>
        <ul className="mt-4 space-y-3 text-sm text-slate-600">
          <li className="rounded-xl bg-slate-50 p-4">Giriş katında akşam 18:00 sonrası video reklamları artırın.</li>
          <li className="rounded-xl bg-slate-50 p-4">25-34 yaş segmenti için moda kampanyalarını öne çıkarın.</li>
          <li className="rounded-xl bg-slate-50 p-4">Şarj istasyonuna yakın bölgelerde kısa banner döngüsü planlayın.</li>
        </ul>
      </section>
    </div>
  );
};

export default Analytics;
