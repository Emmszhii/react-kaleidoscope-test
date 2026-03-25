import { setIsAdd } from "@/store/StoreAction";
import { StoreContext } from "@/store/StoreContext";
import React from "react";
import { FiUserPlus } from "react-icons/fi";
import Layout from "../../../Layout";
import DeveloperList from "./DeveloperList";
import ModalAddDeveloper from "./ModalAddDeveloper";
import useQueryData from "@/components/custom-hooks/useQueryData";
import { apiVersion } from "@/components/helpers/functions-general";
import FetchingSpinner from "@/components/partials/spinners/FetchingSpinner";
import TableSpinner from "@/components/partials/spinners/TableSpinner";
import ButtonSpinner from "@/components/partials/spinners/ButtonSpinner";
import BarLoading from "@/components/partials/spinners/BarLoading";

const Developer = () => {
  const { store, dispatch } = React.useContext(StoreContext);
  const [itemEdit, setItemEdit] = React.useState(null);

  const {
    isLoading,
    isFetching,
    error,
    data: roles,
  } = useQueryData(
    `${apiVersion}/roles`, // endpoint
    "get", // method
    "roles", // key
  );

  const filterRole = roles?.data.filter(
    (item) => item.role_code == "r_is_developer",
  );

  const handleAdd = () => {
    setItemEdit(null);
    dispatch(setIsAdd(true));
  };

  return (
    <>
      <Layout menu="settings-developers">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-dark-900 tracking-tight">
              Developers
            </h1>
            <p className="text-xs sm:text-sm text-dark-400 mt-1">
              Manage team members and their account access levels.
            </p>
          </div>
          {isFetching ? (
            <div className="w-28 h-10">
              <BarLoading />
            </div>
          ) : filterRole?.length == 0 ? null : (
            <button
              onClick={() => handleAdd()}
              className="flex items-center gap-2 px-4 py-2.5 bg-primary text-white text-sm font-semibold
              rounded-xl hover:bg-primary/90 transition-all duration-150 shadow-sm shrink-0"
            >
              <FiUserPlus size={14} />
              Add User
            </button>
          )}
        </div>

        <DeveloperList setItemEdit={setItemEdit} itemEdit={itemEdit} />
      </Layout>

      {store.isAdd && (
        <ModalAddDeveloper itemEdit={itemEdit} filterRole={filterRole} />
      )}
    </>
  );
};

export default Developer;
