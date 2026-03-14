import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <aside className="hidden w-56 flex-col gap-2 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:flex">
      <div className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Kontrol</div>
      <NavLink to="/dashboard" className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100">
        Genel Bakış
      </NavLink>
      <NavLink to="/analytics" className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100">
        Analitik
      </NavLink>
      <NavLink to="/robots" className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100">
        Robotlar
      </NavLink>
      <NavLink to="/ads" className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100">
        Reklamlar
      </NavLink>
    </aside>
  );
};

export default Sidebar;
