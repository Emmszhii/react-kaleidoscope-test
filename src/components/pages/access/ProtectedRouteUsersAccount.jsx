import { queryData } from "@/components/custom-hooks/queryData";
import {
  adminRole,
  apiVersion,
  developerRole,
  devNavUrl,
  studentRole,
} from "@/components/helpers/functions-general";
import PageNotFound from "@/components/partials/PageNotFound";
import FetchingSpinner from "@/components/partials/spinners/FetchingSpinner";
import { setCredentials } from "@/store/StoreAction";
import { StoreContext } from "@/store/StoreContext";
import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRouteUsersAccount = ({ children }) => {
  const { store, dispatch } = React.useContext(StoreContext);
  const [loading, setLoading] = React.useState(true);
  const [isAuth, setIsAuth] = React.useState("");
  const [pageStatus, setPageStatus] = React.useState(false);
  const kalv1token = JSON.parse(localStorage.getItem("kalv1token"));
  const currentPath =
    location.pathname.split("/")[1] === devNavUrl.replace("/", "")
      ? location.pathname.split("/")[2]
      : location.pathname.split("/")[1];
  const isRolePath =
    location.pathname.split("/")[2] == developerRole ||
    location.pathname.split("/")[2] == adminRole ||
    location.pathname.split("/")[2] == studentRole;

  React.useEffect(() => {
    const fetchLogin = async () => {
      const login = await queryData(
        `${apiVersion}/user-account/token`,
        "post",
        {
          token: kalv1token.token,
        },
      );

      const isUserKeyMatched =
        login?.success == true &&
        login.data.user_key === login.data.user_other_password;
      // check if the password from database is matched
      // to the password used to login
      // if not, logout the user

      if (isUserKeyMatched === false) {
        setLoading(false);
        setIsAuth("456");
        localStorage.removeItem("kalv1token");
        return;
      }

      if (typeof login == "undefined" || !login.success) {
        setIsAuth("456");
        setLoading(false);
      } else {
        dispatch(
          setCredentials({
            ...login.data,
            nickName:
              login.data.user_account_first_name[0] +
              login.data.user_account_last_name[0],
          }),
        );
        setIsAuth("123");
        setLoading(false);
        delete login.data.user_account_password;
        delete login.data.user_key;
        delete login.data.role_description;
        delete login.data.role_created;
        delete login.data.role_datetime;
        console.log(login);
      }

      if (
        !login.success ||
        login.data.role.toLowerCase() !== login.data.role_name.toLowerCase()
      ) {
        setPageStatus(true);
      }
      // if (
      //   isRolePath &&
      //   (!login.success ||
      //     login.data.role.toLowerCase() !== login.data.role_name.toLowerCase())
      // ) {
      //   setPageStatus(true);
      // }
      if (
        isRolePath &&
        !location.pathname.includes(
          login.data.role.toLowerCase().replaceAll(" ", "-"),
        )
      ) {
        setPageStatus(true);
      }
    };

    if (kalv1token !== null) {
      setLoading(true);
      fetchLogin();
    } else {
      setIsAuth("456");
      setLoading(false);
      localStorage.removeItem("kalv1token");
    }
  }, [dispatch]);

  if (pageStatus) {
    return <PageNotFound />;
  } else {
    return (
      <>
        {loading ? (
          <FetchingSpinner />
        ) : isAuth === "123" ? (
          children
        ) : (
          <Navigate to={`${devNavUrl}/login`} />
        )}
      </>
    );
  }
};

export default ProtectedRouteUsersAccount;
