import Heatmap from "../components/Heatmap";
import RobotCard from "../components/RobotCard";
import { heatmapPoints } from "../data/mockData";
import { useSelector } from "react-redux";
import { RootState } from "../stores/store";

const Robots = () => {
  const robots = useSelector<RootState, RootState["robots"]["items"]>((state) => state.robots.items);
  const searchQuery = useSelector<RootState, RootState["ui"]["searchQuery"]>(
    (state) => state.ui.searchQuery
  ).toLowerCase();

  const filtered = robots.filter((robot) => {
    if (!searchQuery) return true;
    return [robot.name, robot.id, robot.location].some((value) => value.toLowerCase().includes(searchQuery));
  });

  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-slate-900">Robot Takibi</h1>
            <p className="text-sm text-slate-500">Konum, durum ve pil seviyelerini canlı izleyin.</p>
          </div>
          <div className="rounded-full bg-brand-50 px-4 py-2 text-xs font-semibold text-brand-700">
            Toplam: {filtered.length} robot
          </div>
        </div>
        <div className="mt-6">
          <Heatmap points={heatmapPoints} />
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((robot) => (
          <RobotCard key={robot.id} robot={robot} />
        ))}
      </section>
    </div>
  );
};

export default Robots;
