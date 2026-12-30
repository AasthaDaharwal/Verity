
import {
  LayoutDashboard,
  FolderKanban,
  Upload,
  Files,
  ShieldAlert,
  ClipboardCheck,
  ChartNoAxesCombined,
  Users,
  Settings,
  ShieldCheck,
  ChevronDown,
  LogOut,
} from "lucide-react";

import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "./Sidebar.css";

const getStoredData = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key) || "{}");
  } catch {
    return {};
  }
};


const menuItems = [
  { label: "Dashboard", icon: LayoutDashboard, path: "/workspace" },
  { label: "Verification Cases", icon: FolderKanban, path: "/workspace/cases" },
  { label: "Upload Documents", icon: Upload, path: "/workspace/upload" },
  { label: "All Documents", icon: Files, path: "/workspace/documents" },
  { label: "Fraud Analysis", icon: ShieldAlert, path: "/workspace/fraud-analysis" },
  { label: "Review Queue", icon: ClipboardCheck, path: "/workspace/review-queue" },
  { label: "Analytics & Reports", icon: ChartNoAxesCombined, path: "/workspace/analytics" },
];

const managementItems = [
  { label: "Team Members", icon: Users, path: "/workspace/team" },
  { label: "Organization Settings", icon: Settings, path: "/workspace/settings" },
];

function getInitials(name = "") {
  return name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("") || "U";
}

function Sidebar() {
  const navigate = useNavigate();
  const [workspaceOpen, setWorkspaceOpen] = useState(false);

  const user = getStoredData("verity-user");
  const organization = getStoredData("verity-organization");

  const userName = user.name || "User";
  const organizationName = organization.name || "Organization";
  const userRole = (user.role || "user").replaceAll("_", " ");

  const handleLogout = () => {
    localStorage.removeItem("verity-token");
    localStorage.removeItem("verity-user");
    localStorage.removeItem("verity-organization");

    navigate("/login", { replace: true });
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon">
          <ShieldCheck size={23} />
        </div>

        <div>
          <h2>VERITY</h2>
          <span>DOCUMENT INTELLIGENCE</span>
        </div>
      </div>

      <button
  type="button"
  className="workspace-selector"
  onClick={() => setWorkspaceOpen((prev) => !prev)}
  aria-expanded={workspaceOpen}
>
  <div className="workspace-avatar">
    {getInitials(organizationName)}
  </div>

  <div className="workspace-info">
    <strong>{organizationName}</strong>
    <span>Organization workspace</span>
  </div>

  <ChevronDown
    size={16}
    className={workspaceOpen ? "workspace-chevron open" : "workspace-chevron"}
  />
</button>

{workspaceOpen && (
  <div className="workspace-dropdown">
    <div className="workspace-dropdown-heading">
      Organization Details
    </div>

    <div className="workspace-dropdown-info">
      <span>Organization</span>
      <strong>{organizationName}</strong>
    </div>

    <div className="workspace-dropdown-info">
      <span>Industry</span>
      <strong>
        {organization.industry || "Not specified"}
      </strong>
    </div>

    <button
      type="button"
      className="workspace-settings-link"
      onClick={() => {
        setWorkspaceOpen(false);
        navigate("/workspace/settings");
      }}
    >
      <Settings size={15} />
      Manage Organization
    </button>
  </div>
)}

      <nav className="sidebar-navigation">
        <p className="nav-heading">WORKSPACE</p>

        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              to={item.path}
              key={item.label}
              end={item.path === "/workspace"}
              className={({ isActive }) =>
                `nav-item ${isActive ? "active" : ""}`
              }
            >
              <Icon size={19} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}

        <p className="nav-heading management-heading">MANAGEMENT</p>

        {managementItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              to={item.path}
              key={item.label}
              className={({ isActive }) =>
                `nav-item ${isActive ? "active" : ""}`
              }
            >
              <Icon size={19} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-user">
          <div className="user-avatar">
            {getInitials(userName)}
          </div>

          <div className="user-info">
            <strong>{userName}</strong>
            <span>{userRole}</span>
          </div>

          <button
            type="button"
            className="logout-button"
            onClick={handleLogout}
            aria-label="Log out"
            title="Log out"
          >
            <LogOut size={17} />
          </button>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;