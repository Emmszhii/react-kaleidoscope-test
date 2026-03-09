import { InputText } from "@/components/helpers/FormInputs";
import { setIsAdd } from "@/store/StoreAction";
import { StoreContext } from "@/store/StoreContext";
import { Formik } from "formik";
import React, { useContext } from "react";

const ModalAdd = () => {
  const { store, dispatch } = useContext(StoreContext);

  const handleClose = () => {
    dispatch(setIsAdd(false));
  };

  return (
    <>
      <div
        className="h-[80vh] w-[500px] border-2 border-gray-600 cursor-pointer"
        onClick={handleClose}
      >
        ModalAdd ito
      </div>

      <Formik>
        <div className="relative my-[5rem]">
          <InputText
            label="First name"
            type="text"
            name="children_first_name"
          />
        </div>
      </Formik>
    </>
  );
};

export default ModalAdd;
