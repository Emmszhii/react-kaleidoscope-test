import { StoreContext } from "@/store/StoreContext";
import React from "react";
import Layout from "../../../Layout";

const Developer = () => {
  const { store, dispatch } = React.useContext(StoreContext);

  return (
    <>
      <Layout menu="settings-developers">
        <div className="flex flex-col h-full bg-slate-50 overflow-y-auto"></div>
      </Layout>
    </>
  );
};

export default Developer;
