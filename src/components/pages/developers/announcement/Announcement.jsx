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
        <AnnouncementList setItemEdit={setItemEdit} itemEdit={itemEdit} />
      </Layout>
    </>
  );
};

export default Announcement;
