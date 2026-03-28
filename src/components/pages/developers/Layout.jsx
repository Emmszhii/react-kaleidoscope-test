import ModalSuccess from "@/components/partials/modals/ModalSuccess";
import FetchingSpinner from "@/components/partials/spinners/FetchingSpinner";
import { setIsSearch } from "@/store/StoreAction";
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
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const userCredentials = store.credentials.data;

  const handleNavigate = () => {
    dispatch(setIsSearch(false));
  };


  return (
    <>
      {store.isLogout && <FetchingSpinner />}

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
            <div className="flex-1 min-h-0 overflow-hidden">
              <div className="flex flex-col h-full bg-slate-50 overflow-y-auto">
                <div className="px-4 sm:px-6 lg:px-8 py-6 space-y-6 max-w-7xl mx-auto w-full">
                  <div className="flex flex-col h-full bg-slate-50 overflow-y-auto">
                    {children}
                  </div>
                </div>
              </div>
            </div>
            <MobileBottomNav active={menu} onNavigate={handleNavigate} />
          </div>
        </main>
      </div>

      {store.success && <ModalSuccess />}
    </>
  );
};

export default Layout;
