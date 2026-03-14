import { Robot } from "../types";

type RobotCardProps = {
  robot: Robot;
};

const statusStyles: Record<Robot["status"], string> = {
  online: "bg-emerald-100 text-emerald-700",
  offline: "bg-rose-100 text-rose-700",
  charging: "bg-amber-100 text-amber-700"
};

const RobotCard = ({ robot }: RobotCardProps) => {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base font-semibold text-slate-900">{robot.name}</h3>
          <p className="text-xs text-slate-500">{robot.id}</p>
        </div>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[robot.status]}`}>
          {robot.status}
        </span>
      </div>
      <div className="mt-4 grid gap-2 text-sm text-slate-600">
        <div className="flex items-center justify-between">
          <span>Konum</span>
          <span className="font-medium text-slate-800">{robot.location}</span>
        </div>
        <div className="flex items-center justify-between">
          <span>Son görüldü</span>
          <span className="font-medium text-slate-800">{robot.lastSeen}</span>
        </div>
        <div className="flex items-center justify-between">
          <span>Pil</span>
          <span className="font-medium text-slate-800">%{robot.batteryLevel}</span>
        </div>
      </div>
    </article>
  );
};

export default RobotCard;
