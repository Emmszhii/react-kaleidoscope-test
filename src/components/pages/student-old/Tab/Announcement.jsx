import React from "react";
import { FiBell } from "react-icons/fi";

const ANNOUNCEMENTS = [
  {
    id: 1,
    title: "System Maintenance",
    date: "OCT 21, 2023",
    body: "Routine maintenance scheduled for Saturday. Expect minor downtime during off-peak hours...",
  },
  {
    id: 2,
    title: "New Feature Launch",
    date: "OCT 25, 2023",
    body: "We are excited to announce the launch of our new collaborative whiteboard features...",
  },
  {
    id: 3,
    title: "Discount Offer",
    date: "SEP 30, 2023",
    body: "Get 20% off on all annual plans for a limited time. Upgrade today to lock in your savings!",
  },
  {
    id: 4,
    title: "Welcome Update",
    date: "OCT 15, 2023",
    body: "Updated welcome message for new dashboard users and enhanced onboarding sequence.",
  },
  {
    id: 5,
    title: "API Version 2.0",
    date: "NOV 12, 2023",
    body: "We are deprecating version 1.0 of the API. Please migrate to 2.0 by the end of Q4.",
  },
];

const AnnouncementCard = ({ title, date, body }) => (
  <div className="bg-white border border-slate-100 rounded-2xl px-4 sm:px-6 py-4 sm:py-5 hover:border-slate-200 hover:shadow-sm transition-all duration-200 cursor-pointer group">
    <div className="flex items-start justify-between gap-4">
      <h3 className="text-sm font-semibold text-dark-800 group-hover:text-primary transition-colors duration-150">
        {title}
      </h3>
      <span className="text-[10px] font-medium text-dark-400 tracking-wide whitespace-nowrap mt-0.5">
        {date}
      </span>
    </div>
    <p className="text-xs text-dark-500 mt-1.5 leading-relaxed">{body}</p>
  </div>
);

const Announcements = () => {
  return (
    <div className="flex flex-col h-full bg-slate-50">
      {/* ── Header ── */}
      <div className="px-4 sm:px-8 pt-6 sm:pt-8 pb-4 sm:pb-5 bg-slate-50 shrink-0">
        <h1 className="text-xl sm:text-2xl font-bold text-dark-900 tracking-tight">
          Announcements
        </h1>
        <p className="text-xs sm:text-sm text-dark-400 mt-1">
          Manage and schedule system-wide notifications and updates.
        </p>
      </div>

      {/* ── List ── */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-8 pb-6 sm:pb-8">
        {ANNOUNCEMENTS.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full gap-3 text-dark-400">
            <div className="size-14 rounded-2xl bg-slate-100 flex items-center justify-center">
              <FiBell size={22} className="text-dark-400" />
            </div>
            <div className="text-center">
              <p className="text-sm font-semibold text-dark-500">
                No Announcements
              </p>
              <p className="text-xs text-dark-400 mt-0.5">
                Check back later for updates.
              </p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {ANNOUNCEMENTS.map((item) => (
              <AnnouncementCard key={item.id} {...item} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Announcements;
