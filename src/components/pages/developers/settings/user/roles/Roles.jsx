import { StoreContext } from "@/store/StoreContext";
import React from "react";
import Layout from "../../../Layout";
import RolesList from "./RolesList";
import ModalAddRoles from "./ModalAddRoles";

const Roles = () => {
  const { store, dispatch } = React.useContext(StoreContext);
  const [itemEdit, setItemEdit] = React.useState(null);

  return (
    <>
      <Layout menu="settings-roles">
        <RolesList setItemEdit={setItemEdit} itemEdit={itemEdit} />
      </Layout>

      {store.isAdd && <ModalAddRoles itemEdit={itemEdit} />}
    </>
  );
};

export default Roles;
