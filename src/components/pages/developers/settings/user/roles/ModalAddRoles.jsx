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

const ModalAddRoles = ({ itemEdit }) => {
  const { store, dispatch } = React.useContext(StoreContext);
  const isEdit = false;
  const [form, setForm] = React.useState({ name: "", description: "" });
  const [loading, setLoading] = React.useState(false);
  const isOpen = store.isAdd;

  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: (values) =>
      queryData(
        itemEdit
          ? `${apiVersion}/roles/${itemEdit?.role_aid}`
          : `${apiVersion}/roles`,
        itemEdit ? "put" : "post",
        values,
      ),
    onSuccess: (data) => {
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ["roles"] });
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
    role_name: itemEdit ? itemEdit.role_name : "",
    role_description: itemEdit ? itemEdit.role_description : "",

    role_name_old: itemEdit ? itemEdit.role_name : "",
  };
  const yupSchema = Yup.object({
    role_name: Yup.string().trim().required("Required"),
    role_description: Yup.string().trim().required("Required"),
  });

  const handleClose = () => {
    if (mutation.isPending) return;
    dispatch(setIsAdd(false));
  };

  return (
    <>
      <Modal isOpen={isOpen} onClose={handleClose} size="md" hideHeader>
        {/* Header */}
        <div className="flex items-start justify-between px-6 pt-5 pb-4 border-b border-slate-100">
          <div>
            <h2 className="text-sm font-bold text-dark-800">
              {isEdit ? "Edit Role" : "Add New Role"}
            </h2>
            <p className="text-xs text-dark-400 mt-0.5">
              {isEdit
                ? "Update this role's name and description."
                : "Define a new administrative role for the platform."}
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
          {/* <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-dark-600">
              Role Name
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              placeholder="e.g. Product Moderator"
              className="w-full px-3 py-2.5 text-sm bg-white border border-slate-200 rounded-xl
                text-dark-700 placeholder:text-dark-400 focus:outline-none focus:border-primary/40 transition-colors"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-dark-600">
              Description
            </label>
            <textarea
              value={form.description}
              onChange={(e) => set("description", e.target.value)}
              placeholder="Provide a brief summary of the role's responsibilities."
              rows={4}
              className="w-full resize-none px-3 py-2.5 text-sm bg-white border border-slate-200 rounded-xl
                text-dark-700 placeholder:text-dark-400 focus:outline-none focus:border-primary/40
                transition-colors leading-relaxed"
            />
          </div> */}
          <Formik
            enableReinitialize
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
                        label="Name"
                        name="role_name"
                        placeholder="Admin"
                        disabled={mutation.isPending}
                      />
                    </div>
                    <div className="relative form-input">
                      <InputTextArea
                        type="text"
                        label="Description"
                        name="role_description"
                        placeholder="This is a role for admin"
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
                        "Add Role"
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

        {/* Footer */}
        {/* <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-slate-100 rounded-b-2xl">
          <button
            onClick={handleClose}
            className="px-4 py-2 text-sm font-medium text-dark-500 hover:text-dark-700 hover:bg-slate-100 rounded-xl transition-all duration-150"
          >
            Cancel
          </button>
          <button
            disabled={!isValid || loading}
            className="flex items-center gap-2 px-5 py-2 bg-primary text-white text-sm font-semibold
              rounded-xl hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm"
          >
            {loading && (
              <span className="size-3.5 rounded-full border-2 border-white/40 border-t-white animate-spin" />
            )}
            {isEdit ? "Save Changes" : "Add Role"}
          </button>
        </div> */}
      </Modal>
    </>
  );
};

export default ModalAddRoles;
