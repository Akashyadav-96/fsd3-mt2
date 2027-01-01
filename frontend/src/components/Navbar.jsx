import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  Building2,
  ClipboardList,
  LayoutDashboard,
  Menu,
  PlusCircle,
  X,
} from "lucide-react";

function Navbar() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <>
      <div
        className={`sidebar-overlay ${sidebarOpen ? "open" : ""}`}
        onClick={closeSidebar}
      />

      <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <Building2 size={22} />
          </div>
          <div>
            <h1 className="sidebar-brand-title">CampusCare</h1>
            <div className="sidebar-brand-subtitle">Facility Admin</div>
          </div>
        </div>

        <nav className="sidebar-nav">
          <NavLink
            to="/"
            end
            onClick={closeSidebar}
            className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
          >
            <LayoutDashboard size={18} />
            <span>Dashboard</span>
          </NavLink>

          <NavLink
            to="/submit"
            onClick={closeSidebar}
            className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
          >
            <PlusCircle size={18} />
            <span>Submit Complaint</span>
          </NavLink>

          <NavLink
            to="/complaints"
            onClick={closeSidebar}
            className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
          >
            <ClipboardList size={18} />
            <span>All Complaints</span>
          </NavLink>
        </nav>

        <div className="sidebar-info-box">
          <strong>Helpdesk Support</strong>
          Report classroom, lab, library, electricity, internet, or washroom
          issues for quick resolution.
        </div>
      </aside>

      <header className="topbar">
        <div className="topbar-left">
          <button
            type="button"
            className="menu-toggle-btn"
            onClick={() => setSidebarOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <h2 className="topbar-title">
            Campus Facility Complaint Management System
          </h2>
        </div>

        <span className="topbar-badge">Admin Portal</span>
      </header>
    </>
  );
}
export default Navbar;
