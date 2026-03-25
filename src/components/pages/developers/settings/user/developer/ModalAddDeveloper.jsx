import { queryData } from "@/components/custom-hooks/queryData";
import { InputText } from "@/components/helpers/FormInputs";
import { apiVersion } from "@/components/helpers/functions-general";
import Modal from "@/components/helpers/Modal";
import MessageError from "@/components/partials/MessageError";
import ButtonSpinner from "@/components/partials/spinners/ButtonSpinner";
import {
  setError,
  setIsAccountUpdated,
  setIsAdd,
  setMessage,
  setSuccess,
} from "@/store/StoreAction";
import { StoreContext } from "@/store/StoreContext";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Form, Formik } from "formik";
import React from "react";
import * as Yup from "yup";

const ModalAddDeveloper = ({ itemEdit, filterRole }) => {
  const { store, dispatch } = React.useContext(StoreContext);
  const [emailMessage, setEmailMessage] = React.useState("");

  const [recipientList, setRecipientList] = React.useState([]);
  const [queryCount, setQueryCount] = React.useState(0);
  const [confirmSend, setConfirmSend] = React.useState(false);
  const [isSend, setIsSend] = React.useState(false);
  const [isSendingLoading, setIsSendingLoading] = React.useState(false);
  const [isSuccessSendingEmail, setIsSuccessSendingEmail] =
    React.useState(false);
  const [queryStatus, setQueryStatus] = React.useState(null);
  const [payloadData, setPayloadData] = React.useState(false);
  let successCount = queryCount;
  let totalCount = recipientList.length;
  let percentageValue = (successCount / totalCount) * 100 || 0;

  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: (values) =>
      queryData(
        itemEdit
          ? `${apiVersion}/user-system/${itemEdit?.user_system_aid}`
          : `${apiVersion}/user-system`,
        itemEdit ? "put" : "post",
        values,
      ),
    onSuccess: (data) => {
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ["user-system"] });
      // show error box
      if (!data.success) {
        dispatch(setError(true));
        dispatch(setMessage(data.error));
        setIsSendingLoading(false);
        setIsSuccessSendingEmail(false);
      } else {
        if (itemEdit != null) {
          dispatch(setIsAdd(false));
          dispatch(setSuccess(true));
          dispatch(
            setMessage(
              `Successfully ${
                itemEdit
                  ? `updated. ${emailMessage} ${
                      store.credentials.data.user_system_email ===
                      itemEdit.user_system_email
                        ? "You will be automatically logged out."
                        : ""
                    }`
                  : "added, please check your email for verification."
              }`,
            ),
          );
          return;
        }
        setIsSendingLoading(false);
        setIsSuccessSendingEmail(false);
        setQueryCount((prev) => prev + 1);
        setTimeout(() => {
          dispatch(setIsAdd(false));
          dispatch(setSuccess(true));
          dispatch(
            setMessage(
              `Successfully ${
                itemEdit
                  ? `updated. ${emailMessage} ${
                      store.credentials.data.user_system_email ===
                      itemEdit.user_system_email
                        ? "You will be automatically logged out."
                        : ""
                    }`
                  : "added, please check your email for verification."
              }`,
            ),
          );
        }, 1500);
        if (
          itemEdit &&
          store.credentials.data.user_system_email ===
            itemEdit.user_system_email
        ) {
          dispatch(setIsAccountUpdated(true));
        }
      }
      setRecipientList([]);
    },
  });
  const initVal = {
    ...itemEdit,
    user_system_fname: itemEdit ? itemEdit.user_system_fname : "",
    user_system_lname: itemEdit ? itemEdit.user_system_lname : "",
    user_system_email: itemEdit ? itemEdit.user_system_email : "",
    user_system_role_id: itemEdit
      ? itemEdit.user_system_role_id
      : filterRole?.length > 0
        ? filterRole[0]?.role_aid
        : "",

    user_system_fname_old: itemEdit ? itemEdit.user_system_fname : "",
    user_system_lname_old: itemEdit ? itemEdit.user_system_lname : "",
    user_system_email_old: itemEdit ? itemEdit.user_system_email : "",
  };
  const yupSchema = Yup.object({
    user_system_fname: Yup.string().trim().required("Required"),
    user_system_lname: Yup.string().trim().required("Required"),
    user_system_email: Yup.string().trim().required("Required"),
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
              {itemEdit ? "Edit Developer" : "Add New Developer"}
            </h2>
            <p className="text-xs text-dark-400 mt-0.5">
              {itemEdit
                ? "Update this account's name and email."
                : "Add a new administrative account for the platform."}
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
            enableReinitialize
            initialValues={initVal}
            validationSchema={yupSchema}
            onSubmit={async (values, { setSubmitting, resetForm }) => {
              dispatch(setError(false));
              setQueryCount(0);
              setRecipientList([values]);
              setIsSendingLoading(true);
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
                        name="user_system_fname"
                        placeholder="John"
                        disabled={mutation.isPending}
                      />
                    </div>
                    <div className="relative form-input">
                      <InputText
                        type="text"
                        label="Last Name"
                        name="user_system_lname"
                        placeholder="Doe"
                        disabled={mutation.isPending}
                      />
                    </div>
                    {itemEdit ? (
                      <>
                        <ul className="pb-6 flex items-center gap-4">
                          <li className="odd:font-bold">Email</li>
                          <li className="">{itemEdit.user_system_email}</li>
                        </ul>
                      </>
                    ) : (
                      <>
                        <div className="relative form-input">
                          <InputText
                            type="text"
                            label="Email"
                            name="user_system_email"
                            placeholder="johndoe@gmail.com"
                            disabled={mutation.isPending}
                          />
                        </div>
                      </>
                    )}
                    {store.error && <MessageError />}
                  </div>

                  {!itemEdit && isSendingLoading ? (
                    <div>
                      <div className="mt-10 mb-1 h-10">
                        <div className="w-full bg-gray-200 rounded-sm dark:bg-gray-200 h-6 relative">
                          <div
                            className={`bg-blue-400 text-sm text-white font-medium h-full rounded-sm duration-500 ease-linear flex items-center justify-center absolute left-0 ${
                              percentageValue == 0 && "text-dark"
                            }`}
                            style={{ width: `${percentageValue}%` }}
                          >
                            {Math.floor(percentageValue)}%
                          </div>
                        </div>
                      </div>
                      <h2 className="mb-4 mt-2 text-lg text-center font-normal">
                        Please wait while we create your account.
                      </h2>
                    </div>
                  ) : (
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
                          "Add Account"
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
                  )}
                </Form>
              );
            }}
          </Formik>
        </div>
      </Modal>
    </>
  );
};

export default ModalAddDeveloper;
