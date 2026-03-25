import { StoreContext } from "@/store/StoreContext";
import React from "react";
import {
  DesktopNav,
  MobileBottomNav,
  MobileDrawer,
  MobileTopBar,
} from "./Navigations";

const Layout = ({ menu = "", children }) => {
  const { store, dispatch } = React.useContext(StoreContext);
  const userCredentials = store.credentials.data;
  const [drawerOpen, setDrawerOpen] = React.useState(false);

  const handleNavigate = () => {};

  return (
    <>
      <div className="flex flex-col h-screen bg-slate-900 font-monrope-regular">
        <main className="flex-1 overflow-hidden border border-slate-200 shadow-xl flex flex-col md:flex-row bg-white min-h-0">
          <DesktopNav
            active={menu}
            onNavigate={handleNavigate} // ← was setActiveTab
            userCredentials={userCredentials}
          />
          <MobileTopBar
            userCredentials={userCredentials}
            onMenuOpen={() => setDrawerOpen(true)}
          />
          {drawerOpen && (
            <MobileDrawer
              active={menu}
              onNavigate={handleNavigate} // ← was setActiveTab
              userCredentials={userCredentials}
              onClose={() => setDrawerOpen(false)}
            />
          )}

          <div className="flex-1 min-w-0 min-h-0 overflow-hidden flex flex-col">
            <div className="flex-1 min-h-0 overflow-hidden">{children}</div>
            <MobileBottomNav active={menu} onNavigate={handleNavigate} />
          </div>
        </main>
      </div>
    </>
  );
};

export default Layout;
