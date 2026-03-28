import { StoreContext } from "@/store/StoreContext";
import React from "react";
import Layout from "../Layout";

const Announcements = () => {
  const { store, dispatch } = React.useContext(StoreContext);

  return (
    <>
      <Layout menu="announcement"></Layout>
    </>
  );
};

export default Announcements;
