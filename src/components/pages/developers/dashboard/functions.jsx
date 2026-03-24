import React from "react";
import {
  FiUsers,
  FiMessageSquare,
  FiFrown,
  FiBell,
  FiAlertCircle,
  FiTrendingUp,
  FiTrendingDown,
  FiMinus,
} from "react-icons/fi";

// ── Stat Cards Data ───────────────────────────────────────────────────────────
export const STATS = [
  {
    id: "students",
    label: "Total Students",
    value: "12,450",
    change: "+12%",
    trend: "up",
    icon: FiUsers,
    iconColor: "text-sky-500",
    iconBg: "bg-sky-50",
  },
  {
    id: "conversations",
    label: "Total Conversations",
    value: "45,201",
    change: "+5%",
    trend: "up",
    icon: FiMessageSquare,
    iconColor: "text-violet-500",
    iconBg: "bg-violet-50",
  },
  {
    id: "unsatisfied",
    label: "Unsatisfied Responses",
    value: "128",
    change: "-2%",
    trend: "down",
    icon: FiFrown,
    iconColor: "text-orange-400",
    iconBg: "bg-orange-50",
  },
  {
    id: "announcements",
    label: "Active Announcements",
    value: "12",
    change: "0%",
    trend: "neutral",
    icon: FiBell,
    iconColor: "text-dark-400",
    iconBg: "bg-slate-50",
  },
  {
    id: "tickets",
    label: "Tickets Pending",
    value: "43",
    change: "+8%",
    trend: "up",
    icon: FiAlertCircle,
    iconColor: "text-red-400",
    iconBg: "bg-red-50",
  },
];

// ── Most Searched Questions ───────────────────────────────────────────────────
export const QUESTIONS = [
  {
    question: "How do I reset my portal password?",
    hits: "1,204",
    trend: "up",
  },
  {
    question: "Where can I find my course syllabus?",
    hits: "982",
    trend: "up",
  },
  { question: "When is the spring break 2024?", hits: "756", trend: "neutral" },
  { question: "How to apply for financial aid?", hits: "645", trend: "down" },
];

// ── Trend Icon ────────────────────────────────────────────────────────────────
export const TrendIcon = ({ trend, size = 14 }) => {
  if (trend === "up")
    return <FiTrendingUp size={size} className="text-emerald-500" />;
  if (trend === "down")
    return <FiTrendingDown size={size} className="text-red-400" />;
  return <FiMinus size={size} className="text-dark-400" />;
};

// ── Trend Badge ───────────────────────────────────────────────────────────────
export const TrendBadge = ({ change, trend }) => {
  const colors = {
    up: "text-emerald-600 bg-emerald-50",
    down: "text-red-500 bg-red-50",
    neutral: "text-dark-400 bg-slate-100",
  };
  return (
    <span
      className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-md ${colors[trend]}`}
    >
      {change} {trend === "up" ? "↑" : trend === "down" ? "↓" : ""}
    </span>
  );
};

// ── Stat Card ─────────────────────────────────────────────────────────────────
export const StatCard = ({
  label,
  value,
  change,
  trend,
  icon: Icon,
  iconColor,
  iconBg,
}) => (
  <div className="bg-white border border-slate-100 rounded-2xl p-4 flex flex-col gap-3 hover:shadow-sm transition-shadow duration-200">
    <div className="flex items-start justify-between">
      <div
        className={`size-9 rounded-xl ${iconBg} flex items-center justify-center`}
      >
        <Icon size={16} className={iconColor} />
      </div>
      <TrendBadge change={change} trend={trend} />
    </div>
    <div>
      <p className="text-[11px] text-dark-400 font-medium leading-tight">
        {label}
      </p>
      <p className="text-2xl font-bold text-dark-900 mt-0.5 tracking-tight">
        {value}
      </p>
    </div>
  </div>
);

// ── Donut Chart (SVG) ─────────────────────────────────────────────────────────
export const DonutChart = ({ percentage = 88 }) => {
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center">
      <svg
        width="140"
        height="140"
        viewBox="0 0 140 140"
        className="-rotate-90"
      >
        {/* Track */}
        <circle
          cx="70"
          cy="70"
          r={radius}
          fill="none"
          stroke="#f1f5f9"
          strokeWidth="12"
        />
        {/* Progress */}
        <circle
          cx="70"
          cy="70"
          r={radius}
          fill="none"
          stroke="#019FAB"
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-700"
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="text-2xl font-bold text-dark-900 leading-none">
          {percentage}%
        </span>
        <span className="text-[10px] font-semibold text-primary uppercase tracking-wider mt-0.5">
          Excellent
        </span>
      </div>
    </div>
  );
};
