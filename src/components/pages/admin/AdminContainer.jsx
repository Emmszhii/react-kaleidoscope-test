import React, { useState } from "react";
import {
  DesktopNav,
  MobileTopBar,
  MobileDrawer,
  MobileBottomNav,
} from "./Navigation";
import Dashboard from "./Tab/Dashboard";
import Feedback from "./Tab/Feedback";
import ChatbotManagement from "./Tab/ChatbotManagement";
import Announcements from "./Tab/Announcement";
import Users from "./Tab/Settings/User";
import Roles from "./Tab/Settings/Roles";
import Notifications from "./Tab/Settings/Notification";
import Chatbot from "../../partials/chatbot/Chatbot";
// ── Placeholder pages ─────────────────────────────────────────────────────────
const Placeholder = ({ title }) => (
  <div className="flex flex-col h-full items-center justify-center gap-2 bg-slate-50 text-dark-400">
    <div className="size-12 rounded-2xl bg-slate-100 flex items-center justify-center text-dark-300">
      <svg
        width="20"
        height="20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 6v6m0 0v6m0-6h6m-6 0H6"
        />
      </svg>
    </div>
    <p className="text-sm font-semibold text-dark-500">{title}</p>
    <p className="text-xs text-dark-400">Coming soon</p>
  </div>
);

// ── Tab registry ──────────────────────────────────────────────────────────────
const TABS = {
  dashboard: { component: Dashboard },
  feedback: { component: Feedback },
  chatbot: { component: ChatbotManagement },
  announcements: { component: Announcements },
  "settings-users": { component: Users },
  "settings-roles": { component: Roles },
  "settings-notifications": { component: Notifications },
};

const ADMIN_USER = {
  name: "Alex Rivera",
  role: "Super Admin",
  avatar: null,
};

// ── Container ─────────────────────────────────────────────────────────────────
const AdminContainer = () => {
  const [activeTab, setActiveTab] = useState(
    () => sessionStorage.getItem("adminActiveTab") ?? "dashboard",
  );

  const handleNavigate = (tab) => {
    sessionStorage.setItem("adminActiveTab", tab);
    setActiveTab(tab);
  };

  const [drawerOpen, setDrawerOpen] = useState(false);

  const { component: ActiveView } = TABS[activeTab] ?? TABS.dashboard;

  return (
    <div className="flex flex-col h-screen bg-slate-900 font-monrope-regular">
      <main className="flex-1 overflow-hidden border border-slate-200 shadow-xl flex flex-col md:flex-row bg-white min-h-0">
        <DesktopNav
          active={activeTab}
          onNavigate={handleNavigate} // ← was setActiveTab
          adminUser={ADMIN_USER}
        />
        <MobileTopBar
          adminUser={ADMIN_USER}
          onMenuOpen={() => setDrawerOpen(true)}
        />
        {drawerOpen && (
          <MobileDrawer
            active={activeTab}
            onNavigate={handleNavigate} // ← was setActiveTab
            adminUser={ADMIN_USER}
            onClose={() => setDrawerOpen(false)}
          />
        )}
        <div className="flex-1 min-w-0 min-h-0 overflow-hidden flex flex-col">
          <div className="flex-1 min-h-0 overflow-hidden">
            <ActiveView />
          </div>
          <MobileBottomNav active={activeTab} onNavigate={handleNavigate} />{" "}
          {/* ← was setActiveTab */}
        </div>
      </main>

      {/* Admin-only chatbot widget */}
      <Chatbot />
    </div>
  );
};

export default AdminContainer;
