import { StoreContext } from "@/store/StoreContext";
import React from "react";
import Layout from "../Layout";
import AnnouncementList from "./AnnouncementList";

const Announcement = () => {
  const { store, dispatch } = React.useContext(StoreContext);
  const [itemEdit, setItemEdit] = React.useState(null);

  return (
    <>
      <Layout menu="announcement">
        <div className="flex flex-col h-full bg-slate-50 overflow-y-auto">
          <AnnouncementList setItemEdit={setItemEdit} itemEdit={itemEdit} />
        </div>
      </Layout>
    </>
  );
};

export default Announcement;
