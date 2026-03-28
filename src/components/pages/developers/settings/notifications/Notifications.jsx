import { StoreContext } from "@/store/StoreContext";
import React from "react";
import Layout from "../../Layout";
import NotificationsList from "./NotificationsList";
import ModalAddNotifications from "./ModalAddNotifications";

const Notifications = () => {
  const { store, dispatch } = React.useContext(StoreContext);
  const [itemEdit, setItemEdit] = React.useState(null);

  return (
    <>
      <Layout menu="settings-notifications">
        <NotificationsList setItemEdit={setItemEdit} itemEdit={itemEdit} />
      </Layout>

      {store.isAdd && <ModalAddNotifications itemEdit={itemEdit} />}
    </>
  );
};

export default Notifications;
