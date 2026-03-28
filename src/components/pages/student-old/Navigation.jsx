import webAppLogo from "@/assets/img/webAppLogo.png";
import { checkLocalStorage } from "@/components/helpers/CheckLocalStorage";
import { devNavUrl } from "@/components/helpers/functions-general";
import { setIsLogout } from "@/store/StoreAction";
import { StoreContext } from "@/store/StoreContext";
import { useState } from "react";
import { FiBell, FiLogOut, FiMenu, FiMessageSquare, FiX } from "react-icons/fi";

const NAV_ITEMS = [
  { id: "conversations", label: "Conversations", icon: FiMessageSquare },
  { id: "announcements", label: "Announcements", icon: FiBell },
];

const handleLogout = (dispatch) => {
  dispatch(setIsLogout(true));
  setTimeout(() => {
    if (checkLocalStorage() !== null) {
      localStorage.removeItem("kalv1token");
      window.location.replace(`${devNavUrl}/login`);
      return;
    }
    dispatch(setIsLogout(false));
  }, 1500);
};

// ── Desktop Sidebar ───────────────────────────────────────────────────────────
export const DesktopNav = ({ active, onNavigate, studentUser }) => {
  const { store, dispatch } = React.useContext(StoreContext);

  return (
    <aside className="hidden md:flex flex-col h-full w-65 lg:w-75 bg-white border-r border-slate-100 select-none shrink-0">
      {/* Brand */}
      <div className="flex items-center gap-3 px-5 py-5 border-b border-slate-100">
        <div className="size-9 rounded-xl flex items-center justify-center shrink-0">
          <img
            src={`${webAppLogo}`}
            alt="Kaleidoscope logo"
            className="size-5 object-contain"
          />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-bold text-dark-900 truncate leading-tight">
            Kaleidoscope
          </p>
          <p className="text-[11px] text-dark-400 leading-tight mt-0.5">
            Student Assistant
          </p>
        </div>
      </div>

      {/* Main Menu */}
      <div className="px-3 py-5">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-dark-400 px-2 mb-2">
          Main Menu
        </p>
        <ul className="space-y-0.5">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const isActive = active === id;
            return (
              <li key={id}>
                <button
                  onClick={() => onNavigate(id)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 group
                  ${
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-dark-500 hover:bg-slate-50 hover:text-dark-700"
                  }`}
                >
                  <Icon
                    size={16}
                    className={`shrink-0 transition-colors ${
                      isActive
                        ? "text-primary"
                        : "text-dark-400 group-hover:text-dark-500"
                    }`}
                  />
                  <span className="truncate">{label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* User Profile — pinned to bottom */}
      <div className="mt-auto px-4 py-4 border-t border-slate-100">
        <div className="flex items-center gap-2.5">
          <div className="size-8 rounded-full bg-primary/20 overflow-hidden shrink-0 flex items-center justify-center">
            {studentUser.avatar ? (
              <img
                src={studentUser.avatar}
                alt={studentUser.name}
                className="size-full object-cover"
              />
            ) : (
              <span className="text-xs font-bold text-primary">
                {studentUser.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </span>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-dark-800 truncate leading-tight">
              {studentUser.name}
            </p>
            <p className="text-[10px] text-dark-400 truncate leading-tight mt-0.5">
              {studentUser.studentId}
            </p>
          </div>
          <button
            className="shrink-0 p-1.5 rounded-lg text-dark-400 hover:text-red-500 hover:bg-red-50 transition-all duration-150"
            title="Sign out"
            onClick={() => handleLogout(dispatch)}
          >
            <FiLogOut size={14} />
          </button>
        </div>
      </div>
    </aside>
  );
};

// ── Mobile Top Bar ────────────────────────────────────────────────────────────
export const MobileTopBar = ({ active, studentUser, onMenuOpen }) => (
  <div className="md:hidden flex items-center justify-between px-4 py-3 bg-white border-b border-slate-100 shrink-0">
    <div className="flex items-center gap-2.5">
      <img src={`${webAppLogo}`} alt="logo" className="size-5 object-contain" />
      <span className="text-sm font-bold text-dark-900">Kaleidoscope</span>
    </div>
    <div className="flex items-center gap-2">
      <div className="size-7 rounded-full bg-primary/20 flex items-center justify-center">
        <span className="text-[10px] font-bold text-primary">
          {studentUser.name
            .split(" ")
            .map((n) => n[0])
            .join("")}
        </span>
      </div>
      <button
        onClick={onMenuOpen}
        className="p-1.5 rounded-lg text-dark-500 hover:bg-slate-100 transition-colors"
      >
        <FiMenu size={18} />
      </button>
    </div>
  </div>
);

// ── Mobile Drawer ─────────────────────────────────────────────────────────────
export const MobileDrawer = ({ active, onNavigate, studentUser, onClose }) => {
  const { store, dispatch } = React.useContext(StoreContext);

  return (
    <>
      {/* Backdrop */}
      <div
        className="md:hidden fixed inset-0 bg-black/40 z-40 backdrop-blur-sm"
        onClick={onClose}
      />
      {/* Drawer panel */}
      <div className="md:hidden fixed inset-y-0 left-0 z-50 w-72 bg-white flex flex-col shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-5 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <img
              src={`${webAppLogo}`}
              alt="logo"
              className="size-5 object-contain"
            />
            <div>
              <p className="text-sm font-bold text-dark-900 leading-tight">
                Kaleidoscope
              </p>
              <p className="text-[11px] text-dark-400 leading-tight mt-0.5">
                Student Assistant
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-dark-400 hover:bg-slate-100 transition-colors"
          >
            <FiX size={16} />
          </button>
        </div>

        {/* Menu */}
        <div className="px-3 py-5 flex-1">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-dark-400 px-2 mb-2">
            Main Menu
          </p>
          <ul className="space-y-0.5">
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
              const isActive = active === id;
              return (
                <li key={id}>
                  <button
                    onClick={() => {
                      onNavigate(id);
                      onClose();
                    }}
                    className={`w-full flex items-center gap-2.5 px-3 py-3 rounded-xl text-sm font-medium transition-all duration-150 group
                    ${
                      isActive
                        ? "bg-primary/10 text-primary"
                        : "text-dark-500 hover:bg-slate-50 hover:text-dark-700"
                    }`}
                  >
                    <Icon
                      size={16}
                      className={`shrink-0 ${isActive ? "text-primary" : "text-dark-400"}`}
                    />
                    <span className="truncate">{label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* User profile */}
        <div className="px-4 py-4 border-t border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="size-8 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
              <span className="text-xs font-bold text-primary">
                {studentUser.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-dark-800 truncate">
                {studentUser.name}
              </p>
              <p className="text-[10px] text-dark-400 truncate mt-0.5">
                {studentUser.studentId}
              </p>
            </div>
            <button
              className="p-1.5 rounded-lg text-dark-400 hover:text-red-500 hover:bg-red-50 transition-all"
              onClick={() => handleLogout(dispatch)}
            >
              <FiLogOut size={14} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

// ── Mobile Bottom Nav ─────────────────────────────────────────────────────────
export const MobileBottomNav = ({ active, onNavigate }) => (
  <nav className="md:hidden flex items-center bg-white border-t border-slate-100 shrink-0">
    {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
      const isActive = active === id;
      return (
        <button
          key={id}
          onClick={() => onNavigate(id)}
          className={`flex-1 flex flex-col items-center gap-1 py-3 text-[10px] font-semibold transition-colors
            ${isActive ? "text-primary" : "text-dark-400"}`}
        >
          <Icon size={18} />
          <span>{label}</span>
        </button>
      );
    })}
  </nav>
);

// ── Default export (used for desktop only, mobile handled in Container) ────────
const Navigation = ({ activeItem = "conversations", onNavigate, user }) => {
  const [active, setActive] = useState(activeItem);

  const handleNavigate = (id) => {
    setActive(id);
    onNavigate?.(id);
  };

  const studentUser = user ?? {
    name: "Alex Chen",
    studentId: "Student ID: 2024881",
    avatar: null,
  };

  return (
    <DesktopNav
      active={active}
      onNavigate={handleNavigate}
      studentUser={studentUser}
    />
  );
};

export default Navigation;
