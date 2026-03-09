import React from "react";
import { StoreReducer } from "./StoreReducer";
const isMobileOrTablet = window.matchMedia("(max-width:1027px)").matches;

const initVal = {
  error: false,
  success: false,
  isShow: isMobileOrTablet ? false : true,
  isArchive: false,
  isDelete: false,
  isRestore: false,
  isAdd: false,
  isView: false,
  isSearch: false,
  isCreatePassSuccess: false,
  isForgotPassSuccess: false,
  isLogin: false,
  isLogout: false,
  isAccountUpdated: false,
  isResetPass: false,
  isSettingsOpen: false,
  isReportsOpen: false,
  isDonateNowOpen: false,
  isScrollToTop: false,
  isStripeError: null,
  donorViewTab: "profile",
  childrenViewTab: "profile",
  isNavFullShow: isMobileOrTablet ? true : false,
  scrollPosition: 0,
  credentials: {},
};

const StoreContext = React.createContext();

const StoreProvider = (props) => {
  const [store, dispatch] = React.useReducer(StoreReducer, initVal);

  return (
    <StoreContext.Provider value={{ store, dispatch }}>
      {props.children}
    </StoreContext.Provider>
  );
};

export { StoreContext, StoreProvider };
