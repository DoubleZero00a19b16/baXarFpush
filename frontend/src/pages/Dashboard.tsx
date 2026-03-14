import { useEffect, useMemo, useState } from "react";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, PieChart, Pie, Cell } from "recharts";
import Sidebar from "../components/Sidebar";
import RobotCard from "../components/RobotCard";
import { ageDistribution, genderDistribution } from "../data/mockData";
import { useSelector } from "react-redux";
import { RootState } from "../stores/store";

const palette = ["#2b7fff", "#59a2ff", "#85b8ff"];

const Dashboard = () => {
  const robots = useSelector((state: RootState) => state.robots.items);
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const interval = window.setInterval(() => setNow(new Date()), 60000);
    return () => window.clearInterval(interval);
  }, []);

  const topRobots = useMemo(() => robots.slice(0, 3), [robots]);

  return (
    <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
      <Sidebar />
      <div className="space-y-8">
        <section className="grid gap-4 sm:grid-cols-3">
          {[
            { label: "Aktif Robot", value: robots.filter((robot) => robot.status === "online").length },
            { label: "Bugünkü İzleme", value: "38.420" },
            { label: "Ort. İzleme Süresi", value: "18 sn" }
          ].map((item) => (
            <div key={item.label} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="text-xs text-slate-500">{item.label}</div>
              <div className="mt-2 text-2xl font-semibold text-slate-900">{item.value}</div>
            </div>
          ))}
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-slate-900">Yaş Dağılımı</h2>
              <span className="text-xs text-slate-400">Son 7 gün</span>
            </div>
            <div className="mt-4 h-60">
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
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-slate-900">Cinsiyet Dağılımı</h2>
              <span className="text-xs text-slate-400">Canlı</span>
            </div>
            <div className="mt-4 h-60">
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

        <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-base font-semibold text-slate-900">Öne Çıkan Robotlar</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {topRobots.map((robot) => (
                <RobotCard key={robot.id} robot={robot} />
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-base font-semibold text-slate-900">Header Feed</h2>
            <div className="mt-4 space-y-4 text-sm text-slate-600">
              <div className="flex items-center justify-between rounded-xl bg-slate-50 p-3">
                <span>Hava</span>
                <span className="font-semibold text-slate-900">24°C, Açık</span>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-slate-50 p-3">
                <span>Saat</span>
                <span className="font-semibold text-slate-900">
                  {now.toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" })}
                </span>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-slate-50 p-3">
                <span>Mall Haberleri</span>
                <span className="font-semibold text-slate-900">Yeni sezon kampanyası başladı</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Dashboard;
