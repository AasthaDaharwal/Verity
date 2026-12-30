
import { useState } from "react";
import { Bell, Search, HelpCircle, ChevronDown, UserRound, Settings, LogOut } from "lucide-react";
import { Outlet, useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import "./DashboardLayout.css";

const getStoredData = (key) => {
    try {
        return JSON.parse(localStorage.getItem(key) || "{}");
    } catch {
        return {};
    }
};

const getInitials = (name = "") =>
    name.trim().split(/\s+/).filter(Boolean).slice(0, 2)
        .map((part) => part[0].toUpperCase()).join("") || "U";

function DashboardLayout() {
    const navigate = useNavigate();
    const [profileOpen, setProfileOpen] = useState(false);
    const [notificationOpen, setNotificationOpen] = useState(false);

    const user = getStoredData("verity-user");
    const userName = user.name || "User";
    const userRole = (user.role || "user").replaceAll("_", " ");

    const handleLogout = () => {
        localStorage.removeItem("verity-token");
        localStorage.removeItem("verity-user");
        localStorage.removeItem("verity-organization");
        navigate("/login", { replace: true });
    };

    return (
        <div className="dashboard-layout">
            <Sidebar />

            <main className="dashboard-main">
                <header className="topbar">
                    <div className="topbar-search">
                        <Search size={18} />
                        <input type="text" placeholder="Search cases, documents..." />
                        <kbd>Ctrl K</kbd>
                    </div>

                    <div className="topbar-actions">
                        <button className="icon-button" aria-label="Help"
                            onClick={() => navigate("/workspace/settings")}>
                            <HelpCircle size={19} />
                        </button>

                        <div className="topbar-menu-wrapper">
                            <button
                                className="icon-button notification-button"
                                aria-label="Notifications"
                                onClick={() => {
                                    setNotificationOpen(!notificationOpen);
                                    setProfileOpen(false);
                                }}
                            >
                                <Bell size={19} />
                                <span className="notification-dot"></span>
                            </button>

                            {notificationOpen && (
                                <div className="topbar-dropdown">
                                    <strong>Notifications</strong>
                                    <p className="dropdown-empty">
                                        No notifications available.
                                    </p>
                                </div>
                            )}
                        </div>

                        <div className="topbar-menu-wrapper">
                            <button
                                type="button"
                                className="topbar-profile"
                                onClick={() => {
                                    setProfileOpen(!profileOpen);
                                    setNotificationOpen(false);
                                }}
                            >
                                <div className="topbar-avatar">
                                    {getInitials(userName)}
                                </div>
                                <div>
                                    <strong>{userName}</strong>
                                    <span>{userRole}</span>
                                </div>
                                <ChevronDown size={15} />
                            </button>

                            {profileOpen && (
                                <div className="topbar-dropdown profile-dropdown">
                                    <div className="profile-dropdown-user">
                                        <strong>{userName}</strong>
                                        <span>{user.email || "Email unavailable"}</span>
                                    </div>

                                    <button onClick={() => {
                                        setProfileOpen(false);
                                        navigate("/workspace/settings");
                                    }}>
                                        <Settings size={15} />
                                        Organization Settings
                                    </button>

                                    <button onClick={handleLogout}>
                                        <LogOut size={15} />
                                        Log Out
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </header>

                <section className="dashboard-content">
                    <Outlet />
                </section>
            </main>
        </div>
    );
}

export default DashboardLayout;
