import webAppLogo from "@/assets/img/webAppLogo.png";
import { checkLocalStorage } from "@/components/helpers/CheckLocalStorage";
import { devNavUrl } from "@/components/helpers/functions-general";
import { setIsLogout } from "@/store/StoreAction";
import { StoreContext } from "@/store/StoreContext";
import React from "react";
import {
  FiBell,
  FiChevronDown,
  FiGrid,
  FiLogOut,
  FiMenu,
  FiSettings,
  FiSliders,
  FiX,
} from "react-icons/fi";
import { HiOutlineTicket } from "react-icons/hi";
import { Link } from "react-router-dom";

const NAV_ITEMS = [
  {
    id: "dashboard",
    path: `/dashboard`,
    label: "Dashboard",
    icon: FiGrid,
  },
  {
    id: "feedback",
    path: `/feedback`,
    label: "Feedback/Tickets",
    icon: HiOutlineTicket,
  },
  {
    id: "chatbot",
    path: `/chatbot`,
    label: "Chatbot Management",
    icon: FiSliders,
  },
  {
    id: "announcement",
    path: `/announcement`,
    label: "Announcement",
    icon: FiBell,
  },
  {
    id: "settings",
    path: "/settings",
    label: "Settings",
    icon: FiSettings,
    children: [
      { id: "settings-users", path: `/users`, label: "Users" },
      {
        id: "settings-roles",
        path: `/roles`,
        label: "Roles",
        isDeveloper: true,
      },
      {
        id: "settings-notifications",
        path: `/notifications`,
        label: "Notifications",
      },
    ],
  },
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

// ── Nav Item ──────────────────────────────────────────────────────────────────
const NavItem = ({
  item,
  active,
  onNavigate,
  openDropdown,
  setOpenDropdown,
}) => {
  const { store, dispatch } = React.useContext(StoreContext);
  const role = store.credentials.data.role;
  const roleIsDeveloper = store.credentials.data.role_code == "r_is_developer";

  const isActive =
    active === item.id || item.children?.some((c) => c.id === active);
  const isOpen = openDropdown === item.id;
  const hasChildren = !!item.children;

  const handleClick = () => {
    if (hasChildren) {
      setOpenDropdown(isOpen ? null : item.id);
    } else {
      onNavigate(item.id);
    }
  };

  React.useEffect(() => {
    if (window.location.pathname.includes("/settings")) {
      setOpenDropdown("settings");
    }
  }, []);

  return (
    <li>
      {hasChildren ? (
        <button
          onClick={handleClick}
          className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 group
          ${
            isActive
              ? "bg-primary/10 text-primary"
              : "text-dark-500 hover:bg-slate-50 hover:text-dark-700"
          }`}
        >
          <item.icon
            size={15}
            className={`shrink-0 transition-colors ${
              isActive
                ? "text-primary"
                : "text-dark-400 group-hover:text-dark-500"
            }`}
          />
          <span className="flex-1 truncate text-left">{item.label}</span>

          {hasChildren && (
            <FiChevronDown
              size={13}
              className={`shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : ""} ${
                isActive ? "text-primary" : "text-dark-400"
              }`}
            />
          )}
        </button>
      ) : (
        <Link
          to={`${devNavUrl}/${role}/${item.path}`}
          className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 group
          ${
            isActive
              ? "bg-primary/10 text-primary"
              : "text-dark-500 hover:bg-slate-50 hover:text-dark-700"
          }`}
        >
          <item.icon
            size={15}
            className={`shrink-0 transition-colors ${
              isActive
                ? "text-primary"
                : "text-dark-400 group-hover:text-dark-500"
            }`}
          />
          <span className="flex-1 truncate text-left">{item.label}</span>
        </Link>
      )}
      {/* Dropdown children */}
      {hasChildren && isOpen && (
        <ul className="mt-0.5 pl-9 space-y-0.5 border-slate-100 max-w-full">
          {item.children.map((child) => {
            if (child.isDeveloper && !roleIsDeveloper) return;
            return (
              <li key={child.id} className="w-full">
                <Link
                  to={`${devNavUrl}/${role}/${item.path}/${child.path}`}
                  className={`block w-full text-left text-xs px-2 py-2 rounded-lg font-medium transition-all duration-150
                  ${
                    active === child.id
                      ? "text-primary"
                      : "text-dark-400 hover:text-dark-600 hover:bg-slate-50"
                  }`}
                >
                  {child.label}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </li>
  );
};

// ── Desktop Sidebar ───────────────────────────────────────────────────────────
export const DesktopNav = ({ active, onNavigate, userCredentials }) => {
  const { store, dispatch } = React.useContext(StoreContext);
  const [openDropdown, setOpenDropdown] = React.useState(null);

  return (
    <aside className="hidden md:flex flex-col h-full w-50 lg:w-55 bg-white border-r border-slate-100 select-none shrink-0">
      {/* Brand */}
      <div className="flex items-center gap-3 px-4 py-4 border-b border-slate-100">
        <div className="size-8 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
          <img
            src={`${webAppLogo}`}
            alt="Kaleidoscope"
            className="size-4 object-contain"
          />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-bold text-dark-900 truncate leading-tight">
            Kaleidoscope
          </p>
          <p className="text-[10px] text-primary font-semibold leading-tight mt-0.5 tracking-wide uppercase">
            {userCredentials.role} Console
          </p>
        </div>
      </div>

      {/* Menu */}
      <nav className="flex-1 px-3 py-4 overflow-y-auto">
        <ul className="space-y-0.5">
          {NAV_ITEMS.map((item) => (
            <NavItem
              key={item.id}
              item={item}
              active={active}
              onNavigate={onNavigate}
              openDropdown={openDropdown}
              setOpenDropdown={setOpenDropdown}
            />
          ))}
        </ul>
      </nav>

      {/* User profile */}
      <div className="mt-auto px-3 py-4 border-t border-slate-100">
        <div className="flex items-center gap-2.5">
          <div className="size-8 rounded-full bg-slate-200 overflow-hidden shrink-0 flex items-center justify-center">
            {userCredentials.avatar ? (
              <img
                src={`${webAppLogo}`}
                alt={userCredentials.user_profile_fullname}
                className="size-full object-cover"
              />
            ) : (
              <span className="uppercase text-[10px] font-bold text-dark-500">
                {userCredentials.nickName}
              </span>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-dark-800 truncate leading-tight">
              {userCredentials.user_profile_fullname}
            </p>
            <p className="capitalize text-[10px] text-dark-400 truncate leading-tight mt-0.5">
              {userCredentials.role}
            </p>
          </div>
          <button
            onClick={() => handleLogout(dispatch)}
            className="shrink-0 p-1.5 rounded-lg text-dark-400 hover:text-red-500 hover:bg-red-50 transition-all duration-150"
            title="Sign out"
          >
            <FiLogOut size={13} />
          </button>
        </div>
      </div>
    </aside>
  );
};

// ── Mobile Top Bar ────────────────────────────────────────────────────────────
export const MobileTopBar = ({ userCredentials, onMenuOpen }) => (
  <div className="md:hidden flex items-center justify-between px-4 py-3 bg-white border-b border-slate-100 shrink-0">
    <div className="flex items-center gap-2.5">
      <div className="size-7 rounded-lg bg-primary/10 flex items-center justify-center">
        <img
          src={`${webAppLogo}`}
          alt="Kaleidoscope"
          className="size-4 object-contain"
        />
      </div>
      <div>
        <p className="text-sm font-bold text-dark-900 leading-tight">
          Kaleidoscope
        </p>
        <p className="text-[9px] text-primary font-semibold uppercase tracking-wide leading-tight">
          Admin Console
        </p>
      </div>
    </div>
    <div className="flex items-center gap-2">
      <div className="size-7 rounded-full bg-slate-200 flex items-center justify-center">
        <span className="uppercase text-[9px] font-bold text-dark-500">
          {userCredentials.nickName}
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
export const MobileDrawer = ({
  active,
  onNavigate,
  userCredentials,
  onClose,
}) => {
  const { store, dispatch } = React.useContext(StoreContext);
  const [openDropdown, setOpenDropdown] = React.useState(null);

  return (
    <>
      <div
        className="md:hidden fixed inset-0 bg-black/40 z-40 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="md:hidden fixed inset-y-0 left-0 z-50 w-64 bg-white flex flex-col shadow-2xl">
        <div className="flex items-center justify-between px-4 py-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="size-7 rounded-lg bg-primary/10 flex items-center justify-center">
              <img
                src={`${webAppLogo}`}
                alt="logo"
                className="size-3.5 object-contain"
              />
            </div>
            <div>
              <p className="text-sm font-bold text-dark-900 leading-tight">
                Kaleidoscope
              </p>
              <p className="text-[9px] text-primary font-semibold uppercase tracking-wide">
                Admin Console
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

        <nav className="flex-1 px-3 py-4 overflow-y-auto">
          <ul className="space-y-0.5">
            {NAV_ITEMS.map((item) => (
              <NavItem
                key={item.id}
                item={item}
                active={active}
                onNavigate={(id) => {
                  onNavigate(id);
                  onClose();
                }}
                openDropdown={openDropdown}
                setOpenDropdown={setOpenDropdown}
              />
            ))}
          </ul>
        </nav>

        <div className="px-3 py-4 border-t border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="size-8 rounded-full bg-slate-200 flex items-center justify-center shrink-0">
              <span className="uppercase text-[10px] font-bold text-dark-500">
                {userCredentials.nickName}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-dark-800 truncate">
                {userCredentials.user_profile_fullname}
              </p>
              <p className="capitalize text-[10px] text-dark-400 truncate mt-0.5">
                {userCredentials.role}
              </p>
            </div>
            <button
              onClick={() => handleLogout(dispatch)}
              className="p-1.5 rounded-lg text-dark-400 hover:text-red-500 hover:bg-red-50 transition-all"
            >
              <FiLogOut size={13} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

// ── Mobile Bottom Nav ─────────────────────────────────────────────────────────
export const MobileBottomNav = ({ active, onNavigate }) => {
  const bottomItems = NAV_ITEMS.filter((i) => !i.children).slice(0, 4);
  return (
    <nav className="md:hidden flex items-center bg-white border-t border-slate-100 shrink-0">
      {bottomItems.map(({ id, label, icon: Icon }) => {
        const isActive = active === id;
        return (
          <button
            key={id}
            onClick={() => onNavigate(id)}
            className={`flex-1 flex flex-col items-center gap-1 py-2.5 text-[9px] font-semibold transition-colors
              ${isActive ? "text-primary" : "text-dark-400"}`}
          >
            <Icon size={17} />
            <span className="truncate w-full text-center px-1">{label}</span>
          </button>
        );
      })}
    </nav>
  );
};

// ── Default export ────────────────────────────────────────────────────────────
const Navigation = ({ activeItem = "dashboard", onNavigate, user }) => {
  const userCredentials = user ?? {
    name: "Alex Rivera",
    role: "Super Admin",
    avatar: null,
  };
  return (
    <DesktopNav
      active={activeItem}
      onNavigate={onNavigate ?? (() => {})}
      userCredentials={userCredentials}
    />
  );
};

export default Navigation;
