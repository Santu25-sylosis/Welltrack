
import React, { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import {
  HeartPulse,
  LayoutDashboard,
  Activity,
  CalendarDays,
  ChartNoAxesCombined,
  Smile,
  Settings,
  Menu,
  X,
  LoaderCircle,
  AlertCircle,
} from "lucide-react";

import { useWellness } from "../context/Wellness";

const navigation = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/activities", label: "Activities", icon: Activity },
  { to: "/appointments", label: "Appointments", icon: CalendarDays },
  { to: "/progress", label: "Progress", icon: ChartNoAxesCombined },
  { to: "/mood", label: "Mood Tracker", icon: Smile },
  { to: "/settings", label: "Settings", icon: Settings },
];

export default function Layout() {
  const { data, error, retry } = useWellness();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className={`shell ${data?.settings?.dark ? "dark" : ""}`}>
      <aside className="wt-sidebar">
        <div className="wt-brand">
          <div className="wt-brand-icon">
            <HeartPulse size={28} aria-hidden="true" />
          </div>

          <div>
            <h1>WellTrack</h1>
            <span>Health & Wellbeing</span>
          </div>

          <button
            type="button"
            className="wt-menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>

        <nav
          id="main-navigation"
          aria-label="Main navigation"
          className={`wt-navigation ${menuOpen ? "is-open" : ""}`}
        >
          <p className="wt-nav-heading">WORKSPACE</p>

          {navigation.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              onClick={() => setMenuOpen(false)}
            >
              <Icon size={20} aria-hidden="true" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="wt-sidebar-footer">
          <HeartPulse size={24} aria-hidden="true" />
          <p>Your wellbeing matters.</p>
          <small>One healthy habit at a time.</small>
        </div>
      </aside>

      <main className="wt-main">
        {error && (
          <div role="alert" className="notice">
            <AlertCircle size={20} aria-hidden="true" />
            <span>{error}</span>
            <button onClick={retry}>Retry</button>
          </div>
        )}

        {data ? (
          <Outlet />
        ) : !error ? (
          <div className="wt-loading" role="status">
            <LoaderCircle size={32} className="wt-spinner" />
            <p>Loading your wellness data...</p>
          </div>
        ) : null}
      </main>
    </div>
  );
}
