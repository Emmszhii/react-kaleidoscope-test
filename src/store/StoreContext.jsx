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
  isScrollToTop: false,
  isNavFullShow: isMobileOrTablet ? true : false,
  scrollPosition: 0,
  credentials: {},
  // credentials: {
  //   data: {
  //     nickName: "RL",
  //     role: "developer",
  //     role_aid: 2,
  //     role_code: "r_is_developer",
  //     role_created: "2025-09-11 08:47:24",
  //     role_datetime: "2025-09-11 08:51:43",
  //     role_description: "Developer role",
  //     role_is_active: 1,
  //     role_name: "Developer",
  //     user_key: "$2y$10$utY7Ubxbb2f2i6Nj.0QUR.Ou/uiFF4AAD7RjYHCEmdJoqJCuMJo/6",
  //     user_aid: 5,
  //     user_is_active: 1,
  //     user_email: "emmanuelmanalo707@gmail.com",
  //     user_fname: "Emmanuel",
  //     user_lname: "Manalo",
  //     name: "Emmanuel Manalo",
  //   },
  // },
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
