import { useMemo, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../stores/store";
import { setSearchQuery, toggleLogin } from "../stores/uiSlice";

const navItems = [
  { label: "Home", to: "/" },
  { label: "Dashboard", to: "/dashboard" },
  { label: "Ads", to: "/ads" },
  { label: "Robots", to: "/robots" },
  { label: "Analytics", to: "/analytics" },
  { label: "Contact", to: "/contact" }
];

const Header = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const robots = useSelector<RootState, RootState["robots"]["items"]>((state) => state.robots.items);
  const { searchQuery, isLoggedIn } = useSelector<RootState, RootState["ui"]>((state) => state.ui);

  const robotsOnline = useMemo(
    () => robots.filter((robot) => robot.status === "online").length,
    [robots]
  );

  const handleSearchChange = (value: string) => {
    dispatch(setSearchQuery(value));
  };

  const handleLoginToggle = () => {
    dispatch(toggleLogin());
    setProfileOpen(false);
  };

  const handleNavClick = () => {
    setMobileOpen(false);
    setProfileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="text-xl font-semibold text-brand-900" aria-label="Baxar ana sayfa">
          Baxar
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Ana menü">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={handleNavClick}
              className={({ isActive }) =>
                `text-sm font-medium transition ${
                  isActive ? "text-brand-700" : "text-slate-600 hover:text-brand-700"
                }`
              }
              aria-current={location.pathname === item.to ? "page" : undefined}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <div className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
            Robots online: {robotsOnline}
          </div>
          <label className="relative">
            <span className="sr-only">Hızlı arama</span>
            <input
              value={searchQuery}
              onChange={(event) => handleSearchChange(event.target.value)}
              className="h-9 w-44 rounded-full border border-slate-200 bg-white px-4 text-sm text-slate-700 shadow-sm focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-200"
              placeholder="Hızlı arama"
              aria-label="Hızlı arama"
            />
          </label>
          <div className="relative">
            {!isLoggedIn ? (
              <Link
                to="/login"
                className="rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
                onClick={handleNavClick}
              >
                Login
              </Link>
            ) : (
              <button
                type="button"
                className="rounded-full border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 shadow-sm hover:border-brand-300"
                onClick={() => setProfileOpen((value) => !value)}
                aria-expanded={profileOpen}
                aria-haspopup="menu"
              >
                Profil
              </button>
            )}
            {isLoggedIn && profileOpen && (
              <div
                className="absolute right-0 mt-2 w-40 rounded-xl border border-slate-200 bg-white p-2 shadow-lg"
                role="menu"
              >
                <button type="button" className="block w-full rounded-lg px-3 py-2 text-left text-sm text-slate-600 hover:bg-slate-100">
                  Profile
                </button>
                <button type="button" className="block w-full rounded-lg px-3 py-2 text-left text-sm text-slate-600 hover:bg-slate-100">
                  Settings
                </button>
                <button
                  type="button"
                  className="w-full rounded-lg px-3 py-2 text-left text-sm text-slate-600 hover:bg-slate-100"
                  onClick={handleLoginToggle}
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-full border border-slate-200 p-2 text-slate-600 md:hidden"
          onClick={() => setMobileOpen((value) => !value)}
          aria-label="Menüyü aç"
          aria-expanded={mobileOpen}
        >
          <span className="h-5 w-5">{mobileOpen ? "✕" : "☰"}</span>
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-100 bg-white md:hidden">
          <div className="mx-auto w-full max-w-7xl space-y-4 px-4 py-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-2">
              <div className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
                Robots online: {robotsOnline}
              </div>
              <input
                value={searchQuery}
                onChange={(event) => handleSearchChange(event.target.value)}
                className="h-9 w-full rounded-full border border-slate-200 bg-white px-4 text-sm text-slate-700 shadow-sm focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-200"
                placeholder="Hızlı arama"
                aria-label="Hızlı arama"
              />
            </div>
            <nav className="grid gap-2" aria-label="Mobil menü">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={handleNavClick}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-2 text-sm font-medium ${
                      isActive ? "bg-brand-50 text-brand-700" : "text-slate-600 hover:bg-slate-100"
                    }`
                  }
                  aria-current={location.pathname === item.to ? "page" : undefined}
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
            <div className="flex items-center gap-3">
              {!isLoggedIn ? (
                <Link
                  to="/login"
                  onClick={handleNavClick}
                  className="rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700"
                >
                  Login
                </Link>
              ) : (
                <button
                  type="button"
                  className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700"
                  onClick={handleLoginToggle}
                >
                  Logout
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
