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
const STATS = [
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
const QUESTIONS = [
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
const TrendIcon = ({ trend, size = 14 }) => {
  if (trend === "up")
    return <FiTrendingUp size={size} className="text-emerald-500" />;
  if (trend === "down")
    return <FiTrendingDown size={size} className="text-red-400" />;
  return <FiMinus size={size} className="text-dark-400" />;
};

// ── Trend Badge ───────────────────────────────────────────────────────────────
const TrendBadge = ({ change, trend }) => {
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
const StatCard = ({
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
const DonutChart = ({ percentage = 88 }) => {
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

// ── Dashboard ─────────────────────────────────────────────────────────────────
const Dashboard = () => {
  return (
    <div className="flex flex-col h-full bg-slate-50 overflow-y-auto">
      <div className="px-4 sm:px-6 lg:px-8 py-6 space-y-6 max-w-screen-xl mx-auto w-full">
        {/* ── Stat Cards ── */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {STATS.map((stat) => (
            <StatCard key={stat.id} {...stat} />
          ))}
        </div>

        {/* ── Bottom row ── */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_260px] gap-4">
          {/* Most Searched Questions */}
          <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100">
              <h2 className="text-sm font-bold text-dark-800">
                Most Searched Questions
              </h2>
              <p className="text-xs text-dark-400 mt-0.5">
                Top queries submitted by students
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-slate-50">
                    <th className="px-5 py-3 text-[10px] font-bold uppercase tracking-widest text-dark-400">
                      Question
                    </th>
                    <th className="px-5 py-3 text-[10px] font-bold uppercase tracking-widest text-dark-400">
                      Hits
                    </th>
                    <th className="px-5 py-3 text-[10px] font-bold uppercase tracking-widest text-dark-400">
                      Trend
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {QUESTIONS.map((row, i) => (
                    <tr
                      key={i}
                      className="border-b border-slate-50 last:border-0 hover:bg-slate-50/60 transition-colors duration-100"
                    >
                      <td className="px-5 py-3.5 text-sm text-dark-700 font-medium">
                        {row.question}
                      </td>
                      <td className="px-5 py-3.5 text-sm text-dark-500 font-semibold tabular-nums">
                        {row.hits}
                      </td>
                      <td className="px-5 py-3.5">
                        <TrendIcon trend={row.trend} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Satisfaction Rate */}
          <div className="bg-white border border-slate-100 rounded-2xl p-5 flex flex-col">
            <div className="mb-4">
              <h2 className="text-sm font-bold text-dark-800">
                Satisfaction Rate
              </h2>
              <p className="text-xs text-dark-400 mt-0.5">
                Overall user feedback score
              </p>
            </div>

            <div className="flex-1 flex items-center justify-center py-2">
              <DonutChart percentage={88} />
            </div>

            <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-slate-100">
              <div className="text-center">
                <p className="text-[10px] font-bold uppercase tracking-widest text-dark-400">
                  Positive
                </p>
                <p className="text-lg font-bold text-dark-800 mt-0.5">10.8k</p>
              </div>
              <div className="text-center">
                <p className="text-[10px] font-bold uppercase tracking-widest text-dark-400">
                  Negative
                </p>
                <p className="text-lg font-bold text-dark-800 mt-0.5">1.2k</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
