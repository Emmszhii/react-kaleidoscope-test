import { queryData } from "@/components/custom-hooks/queryData";
import { queryDataInfinite } from "@/components/custom-hooks/queryDataInfinite";
import { InputText, InputTextArea } from "@/components/helpers/FormInputs";
import { apiVersion, formatDate } from "@/components/helpers/functions-general";
import Loadmore from "@/components/partials/Loadmore";
import MessageError from "@/components/partials/MessageError";
import ModalDelete from "@/components/partials/modals/ModalDelete";
import ModalRestore from "@/components/partials/modals/ModalRestore";
import NoData from "@/components/partials/NoData";
import ServerError from "@/components/partials/ServerError";
import ButtonSpinner from "@/components/partials/spinners/ButtonSpinner";
import TableLoading from "@/components/partials/spinners/TableLoading";
import {
    setError,
    setIsAdd,
    setIsDelete,
    setMessage,
    setSuccess,
} from "@/store/StoreAction";
import { StoreContext } from "@/store/StoreContext";
import {
    useInfiniteQuery,
    useMutation,
    useQueryClient,
} from "@tanstack/react-query";
import { Form, Formik } from "formik";
import React from "react";
import { FaPencilAlt, FaTrash } from "react-icons/fa";
import { useInView } from "react-intersection-observer";
import * as Yup from "yup";
import { columnTable } from "./functions";

const AnnouncementList = ({ setItemEdit, itemEdit }) => {
  const { store, dispatch } = React.useContext(StoreContext);

  // page
  const [dataItem, setDataItem] = React.useState(null);
  const [onSearch, setOnSearch] = React.useState(false);
  const [page, setPage] = React.useState(1);
  const search = React.useRef({ value: "" });
  const { ref, inView } = useInView();
  let counter = 1;
  // use if with loadmore button and search bar
  const {
    data: result,
    error,
    fetchNextPage,
    hasNextPage,
    isFetching,
    isFetchingNextPage,
    status,
  } = useInfiniteQuery({
    queryKey: ["announcements", search.current?.value, store.isSearch],
    queryFn: async ({ pageParam = 1 }) =>
      await queryDataInfinite(
        `${apiVersion}/announcements/search`, // search endpoint
        `${apiVersion}/announcements/page/${pageParam}`, // list endpoint
        store.isSearch, // search boolean, // search boolean
        {
          is_active: "",
          searchValue: search?.current?.value,
          id: "",
        },
        `post`,
      ),
    getNextPageParam: (lastPage) => {
      if (lastPage.page < lastPage.total) {
        return lastPage.page + lastPage.count;
      }
      return;
    },
    refetchOnWindowFocus: true,
  });
  React.useEffect(() => {
    if (inView) {
      setPage((prev) => prev + 1);
      fetchNextPage();
    }
  }, [inView]);

  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: (values) =>
      queryData(
        itemEdit
          ? `${apiVersion}/announcements/${itemEdit?.announcement_aid}`
          : `${apiVersion}/announcements`,
        itemEdit ? "put" : "post",
        values,
      ),
    onSuccess: (data) => {
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ["announcements"] });
      // show error box
      if (!data.success) {
        dispatch(setError(true));
        dispatch(setMessage(data.error));
      } else {
        dispatch(setIsAdd(false));
        dispatch(setSuccess(true));
        dispatch(
          setMessage(`Successfully ${itemEdit ? `updated.` : "published."}`),
        );
      }
    },
  });
  const initVal = {
    ...itemEdit,
    announcement_title: itemEdit ? itemEdit.announcement_title : "",
    announcement_description: itemEdit ? itemEdit.announcement_description : "",

    announcement_title_old: itemEdit ? itemEdit.announcement_title : "",
  };
  const yupSchema = Yup.object({
    announcement_title: Yup.string().trim().required("Required"),
    announcement_description: Yup.string().trim().required("Required"),
  });

  const handleDelete = (item) => {
    dispatch(setIsDelete(true));
    setDataItem(item);
  };

  return (
    <>
      <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden">
        <div className="px-6 pt-6 pb-2">
          <h1 className="text-xl sm:text-2xl font-bold text-dark-900 tracking-tight">
            Post New Announcement
          </h1>
          <p className="text-xs sm:text-sm text-dark-400 mt-1">
            Communicate updates, news, and maintenance alerts to all active
            users across the platform.
          </p>
        </div>
        <Formik
          enableReinitialize
          initialValues={initVal}
          validationSchema={yupSchema}
          onSubmit={async (values, { setSubmitting, resetForm }) => {
            dispatch(setError(false));
            mutation.mutate(values);
            resetForm();
          }}
        >
          {(props) => {
            return (
              <Form>
                <div className="px-6 pb-6 pt-4 space-y-4">
                  <div className="relative form-input">
                    <InputText
                      type="text"
                      label="Announcement Title"
                      name="announcement_title"
                      placeholder="e.g. Scheduled System Maintenance"
                      disabled={mutation.isPending}
                    />
                  </div>
                  <div className="relative form-input">
                    <InputTextArea
                      type="text"
                      label="Announcement Message"
                      name="announcement_description"
                      placeholder="e.g. Scheduled System Maintenance"
                      disabled={mutation.isPending}
                    />
                  </div>
                  {store.error && <MessageError />}
                </div>

                <div className="modal-action px-6 mt-0">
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
                      "Publish Announcement"
                    )}
                  </button>
                  {(props.dirty || itemEdit) && (
                    <button
                      type="reset"
                      onClick={() => setItemEdit(null)}
                      className="btn-modal-cancel w-25"
                      disabled={mutation.isPending}
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </Form>
            );
          }}
        </Formik>
      </div>

      <div className="flex flex-col bg-white border border-slate-100 rounded-2xl overflow-hidden mt-4">
        <div className="overflow-x-auto overflow-y-auto lg:max-h-110">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/60">
                {columnTable.map((item, key) => {
                  return (
                    <th
                      key={key}
                      className={`px-4 py-3 text-[10px] font-bold uppercase tracking-widest text-dark-400 whitespace-nowrap ${item.className} `}
                    >
                      <div
                        className={`flex items-center gap-2 ${columnTable?.length == key + 1 && "justify-end"}`}
                      >
                        {item.name}
                        {key == 0 && (
                          <>
                            {isFetching ? (
                              <ButtonSpinner />
                            ) : store.isSearch ? (
                              <span>{result?.pages[0]?.count}</span>
                            ) : (
                              <span>{result?.pages[0]?.total}</span>
                            )}
                          </>
                        )}
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {(status === "pending" ||
                (status !== "error" && result?.pages[0]?.count === 0)) && (
                <tr className="">
                  <td colSpan="100%" className="p-10">
                    {status === "pending" ? (
                      <TableLoading count={20} cols={3} />
                    ) : (
                      <NoData />
                    )}
                  </td>
                </tr>
              )}
              {error && (
                <tr>
                  <td colSpan="100%" className="p-10">
                    <ServerError />
                  </td>
                </tr>
              )}
              {result?.pages?.map((page, key) => (
                <React.Fragment key={key}>
                  {page?.data?.map((item, key) => {
                    return (
                      <tr key={key} className="sm:table-row group relative">
                        <td className="capitalize">
                          {counter++}.. {item.announcement_title}
                        </td>
                        <td className="capitalize">
                          {formatDate(
                            item.announcement_date,
                            "--",
                            "short-date-no-tz",
                          )}
                        </td>
                        <td>
                          <div className="flex items-center justify-end right-5 gap-3">
                            <button
                              type="button"
                              className="tooltip-action-table"
                              onClick={(e) => {
                                setItemEdit(item);
                              }}
                              data-tooltip="Update"
                            >
                              <FaPencilAlt />
                            </button>
                            <button
                              type="button"
                              className="tooltip-action-table"
                              onClick={(e) => handleDelete(item)}
                              data-tooltip="Delete"
                            >
                              <FaTrash />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </React.Fragment>
              ))}
            </tbody>
          </table>
          <div className="loadmore flex justify-center flex-col items-center pb-10">
            <Loadmore
              fetchNextPage={fetchNextPage}
              isFetchingNextPage={isFetchingNextPage}
              hasNextPage={hasNextPage}
              result={result?.pages[0]}
              setPage={setPage}
              page={page}
              refView={ref}
              isSearchOrFilter={store.isSearch}
            />
          </div>
        </div>
      </div>

      {store.isRestore && (
        <ModalRestore
          mysqlApiRestore={`${apiVersion}/announcements/active/${dataItem?.announcement_aid}`}
          msg={`Are you sure you want to restore`}
          successMsg={"Restored successfully."}
          item={dataItem}
          queryKey={"announcements"}
        />
      )}

      {store.isDelete && (
        <ModalDelete
          mysqlApiDelete={`${apiVersion}/announcements/${dataItem?.announcement_aid}`}
          msg={`Are you sure you want to delete`}
          successMsg={"Deleted successfully."}
          item={dataItem}
          queryKey={"announcements"}
        />
      )}
    </>
  );
};

export default AnnouncementList;
