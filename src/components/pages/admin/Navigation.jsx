import { setIsAdd } from "@/store/StoreAction";
import { StoreContext } from "@/store/StoreContext";
import React, { useContext } from "react";
import ModalAdd from "./ModalAdd";

const Navigation = () => {
  const { store, dispatch } = useContext(StoreContext);

  const handleAdd = () => {
    dispatch(setIsAdd(true));
  };

  return (
    <>
      <div
        className="text-blue-500 font-bold cursor-pointer"
        onClick={handleAdd}
      >
        Navigation
      </div>

      {store.isAdd && <ModalAdd/>}
    </>
  );
};

export default Navigation;
