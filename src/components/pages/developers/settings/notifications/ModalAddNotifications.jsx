import { queryData } from "@/components/custom-hooks/queryData";
import { InputText, InputTextArea } from "@/components/helpers/FormInputs";
import { apiVersion } from "@/components/helpers/functions-general";
import Modal from "@/components/helpers/Modal";
import MessageError from "@/components/partials/MessageError";
import ButtonSpinner from "@/components/partials/spinners/ButtonSpinner";
import {
  setError,
  setIsAdd,
  setMessage,
  setSuccess,
} from "@/store/StoreAction";
import { StoreContext } from "@/store/StoreContext";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Form, Formik } from "formik";
import React from "react";
import * as Yup from "yup";

const ModalAddNotifications = ({ itemEdit }) => {
  const { store, dispatch } = React.useContext(StoreContext);

  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: (values) =>
      queryData(
        itemEdit
          ? `${apiVersion}/notification/${itemEdit?.notifications_aid}`
          : `${apiVersion}/notification`,
        itemEdit ? "put" : "post",
        values,
      ),
    onSuccess: (data) => {
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ["notification"] });
      // show error box
      if (!data.success) {
        dispatch(setError(true));
        dispatch(setMessage(data.error));
      } else {
        dispatch(setIsAdd(false));
        dispatch(setSuccess(true));
        dispatch(
          setMessage(`Successfully ${itemEdit ? `updated.` : "added."}`),
        );
      }
    },
  });
  const initVal = {
    ...itemEdit,
    notifications_first_name: itemEdit ? itemEdit.notifications_first_name : "",
    notifications_last_name: itemEdit ? itemEdit.notifications_last_name : "",
    notifications_email: itemEdit ? itemEdit.notifications_email : "",

    notifications_first_name_old: itemEdit
      ? itemEdit.notifications_first_name
      : "",
    notifications_last_name_old: itemEdit
      ? itemEdit.notifications_last_name
      : "",
    notifications_email_old: itemEdit ? itemEdit.notifications_email : "",
  };
  const yupSchema = Yup.object({
    notifications_first_name: Yup.string().trim().required("Required"),
    notifications_last_name: Yup.string().trim().required("Required"),
    notifications_email: Yup.string()
      .trim()
      .email("Invalid email")
      .required("Required"),
  });

  const handleClose = () => {
    if (mutation.isPending) return;
    dispatch(setIsAdd(false));
  };

  return (
    <>
      <Modal isOpen={store.isAdd} onClose={handleClose} size="md" hideHeader>
        {/* Header */}
        <div className="flex items-start justify-between px-6 pt-5 pb-4 border-b border-slate-100">
          <div>
            <h2 className="text-sm font-bold text-dark-800">
              {itemEdit ? "Edit Notifications" : "Add New Notifications"}
            </h2>
            <p className="text-xs text-dark-400 mt-0.5">
              {itemEdit ? "Update " : "Enter "}the email address of the
              administrator who should receive system notifications and alerts.
            </p>
          </div>
          <button
            onClick={handleClose}
            className="size-7 rounded-lg flex items-center justify-center text-dark-400 hover:text-dark-600 hover:bg-slate-100 transition-all shrink-0"
          >
            ✕
          </button>
        </div>

        {/* Form */}
        <div className="px-6 py-5 space-y-4">
          <Formik
            initialValues={initVal}
            validationSchema={yupSchema}
            onSubmit={async (values, { setSubmitting, resetForm }) => {
              dispatch(setError(false));
              mutation.mutate(values);
            }}
          >
            {(props) => {
              return (
                <Form>
                  <div className="space-y-4">
                    <div className="relative form-input">
                      <InputText
                        type="text"
                        label="First Name"
                        name="notifications_first_name"
                        placeholder="John"
                        disabled={mutation.isPending}
                      />
                    </div>
                    <div className="relative form-input">
                      <InputText
                        type="text"
                        label="Last Name"
                        name="notifications_last_name"
                        placeholder="Doe"
                        disabled={mutation.isPending}
                      />
                    </div>
                    <div className="relative form-input">
                      <InputText
                        type="email"
                        label="Email"
                        name="notifications_email"
                        placeholder="eg. johndoe@gmail.com"
                        disabled={mutation.isPending}
                      />
                    </div>
                    {store.error && <MessageError />}
                  </div>

                  <div className="modal-action pt-4 mb-0 border-t border-slate-100 rounded-b-2xl">
                    <button
                      type="submit"
                      disabled={mutation.isPending || !props.dirty}
                      className="btn-modal-submit w-fit"
                    >
                      {mutation.isPending ? (
                        <ButtonSpinner />
                      ) : itemEdit ? (
                        "Save"
                      ) : (
                        "Add Notification"
                      )}
                    </button>
                    <button
                      type="reset"
                      className="btn-modal-cancel w-25"
                      onClick={handleClose}
                      disabled={mutation.isPending}
                    >
                      Cancel
                    </button>
                  </div>
                </Form>
              );
            }}
          </Formik>
        </div>
      </Modal>
    </>
  );
};

export default ModalAddNotifications;
