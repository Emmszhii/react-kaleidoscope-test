import React, { useState } from "react";
import { DesktopNav, MobileTopBar, MobileDrawer, MobileBottomNav } from "./Navigation";
import Chatbot from "./Tab/Chatbot";
import Announcements from "./Tab/Announcement";

const TABS = {
  conversations: { component: Chatbot },
  announcements: { component: Announcements },
};

const USER = {
  name: "Alex Chen",
  studentId: "Student ID: 2024881",
  avatar: null,
};

const Container = () => {
  const [activeTab, setActiveTab] = useState("conversations");
  const [drawerOpen, setDrawerOpen] = useState(false);

  const { component: ActiveView } = TABS[activeTab] ?? TABS.conversations;

  return (
    <div className="flex flex-col h-screen bg-dark font-monrope-regular">
      <main className="flex-1 overflow-hidden border border-slate-200 shadow-xl flex flex-col md:flex-row bg-white min-h-0">

        {/* ── Desktop Sidebar ── */}
        <DesktopNav
          active={activeTab}
          onNavigate={setActiveTab}
          studentUser={USER}
        />

        {/* ── Mobile Top Bar ── */}
        <MobileTopBar
          active={activeTab}
          studentUser={USER}
          onMenuOpen={() => setDrawerOpen(true)}
        />

        {/* ── Mobile Drawer ── */}
        {drawerOpen && (
          <MobileDrawer
            active={activeTab}
            onNavigate={setActiveTab}
            studentUser={USER}
            onClose={() => setDrawerOpen(false)}
          />
        )}

        {/* ── Tab Content ── */}
        <div className="flex-1 min-w-0 min-h-0 overflow-hidden flex flex-col">
          <div className="flex-1 min-h-0 overflow-hidden">
            <ActiveView />
          </div>

          {/* ── Mobile Bottom Nav ── */}
          <MobileBottomNav active={activeTab} onNavigate={setActiveTab} />
        </div>

      </main>
    </div>
  );
};

export default Container;