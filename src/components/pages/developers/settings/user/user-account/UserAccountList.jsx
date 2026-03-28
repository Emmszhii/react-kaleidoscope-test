import { queryDataInfinite } from "@/components/custom-hooks/queryDataInfinite";
import { apiVersion } from "@/components/helpers/functions-general";
import { StatusBadge } from "@/components/pages/admin/Components/Table/Table";
import SearchBar from "@/components/partials/filter/SearchBar";
import FilterStatus from "@/components/partials/FilterStatus";
import Loadmore from "@/components/partials/Loadmore";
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
  setIsRestore,
  setIsSearch,
} from "@/store/StoreAction";
import { StoreContext } from "@/store/StoreContext";
import { useInfiniteQuery } from "@tanstack/react-query";
import React from "react";
import {
  FaEdit,
  FaHistory,
  FaKey,
  FaList,
  FaTrash,
  FaUserAltSlash,
} from "react-icons/fa";
import { useInView } from "react-intersection-observer";
import ModalReset from "../ModalReset";
import ModalSuspend from "../ModalSuspend";
import { columnTable } from "./functions";

const UserAccountList = ({ setItemEdit, itemEdit }) => {
  const { store, dispatch } = React.useContext(StoreContext);
  const [isReset, setReset] = React.useState(false);
  const [isSuspended, setSuspended] = React.useState(false);
  const [filterData, setFilterData] = React.useState("");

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
    queryKey: [
      "user-account",
      search.current?.value,
      store.isSearch,
      filterData,
    ],
    queryFn: async ({ pageParam = 1 }) =>
      await queryDataInfinite(
        `${apiVersion}/user-account/search`, // search endpoint
        `${apiVersion}/user-account/page/${pageParam}`, // list endpoint
        false, // search boolean, // search boolean
        {
          filterData,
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

  const handleEdit = (item) => {
    setItemEdit(item);
    dispatch(setIsAdd(true));
  };

  const handleSuspend = (item) => {
    setSuspended(true);
    setDataItem({
      ...item,
      id: item?.user_account_aid,
      name: item?.user_account_fullname,
    });
  };
  const handleRestore = (item) => {
    dispatch(setIsRestore(true));
    setDataItem({
      ...item,
      id: item?.user_account_aid,
      name: item?.user_account_fullname,
    });
  };
  const handleDelete = (item) => {
    dispatch(setError(false));
    dispatch(setIsDelete(true));
    setDataItem({
      ...item,
      id: item?.user_account_aid,
      name: item?.user_account_fullname,
    });
  };
  const handleReset = (item) => {
    setReset(true);
    setDataItem({
      ...item,
      id: item?.user_account_aid,
      name: item?.user_account_fullname,
    });
  };

  const handleClear = () => {
    dispatch(setIsSearch(false));
    search.current.value = "";
    setFilterData("");
  };

  return (
    <>
      <div className="hidden sm:block">
        <div className="mt-3">
          {/* FILTER SEARCH */}
          <div className="flex flex-col sm:flex-row justify-between gap-2 pr-0 ">
            <div className="flex gap-2">
              <FilterStatus
                filterData={filterData}
                setFilterData={setFilterData}
                setPage={setPage}
              />
              <div className="relative ml-2 flex items-center gap-1 text-sm text-gray-600">
                <FaList />
                <span>
                  {status === "error" ? (
                    "0"
                  ) : isFetching || status === "pending" ? (
                    <ButtonSpinner />
                  ) : store.isSearch ? (
                    result?.pages[0]?.count
                  ) : (
                    result?.pages[0]?.total
                  )}
                </span>
                {(store.isSearch || filterData) && (
                  <span
                    className="ml-3 underline text-xs  cursor-pointer hover:text-primary"
                    onClick={(e) => handleClear(e)}
                  >
                    Clear
                  </span>
                )}
              </div>
            </div>

            <div className="w-full sm:max-w-80">
              <SearchBar
                search={search}
                dispatch={dispatch}
                setOnSearch={setOnSearch}
                onSearch={onSearch}
              />
            </div>
          </div>
        </div>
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
                      className={`py-3 text-[10px] font-bold uppercase tracking-widest text-dark-400 whitespace-nowrap ${item.className} `}
                    >
                      <div
                        className={`flex items-center gap-2 ${columnTable?.length == key + 1 && "justify-end"}`}
                      >
                        {item.name}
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
                    const isCurrentUser =
                      store.credentials.data.role_code == "r_is_developer" &&
                      item.user_system_aid ==
                        store.credentials.data.user_system_aid;
                    return (
                      <tr key={key} className="sm:table-row group relative">
                        <td className="capitalize pl-3.5">{counter++}.</td>
                        <td className="capitalize">
                          <StatusBadge
                            status={
                              item.user_account_is_active == 1
                                ? "Active"
                                : "Inactive"
                            }
                          />
                        </td>
                        <td className="capitalize">
                          {item.user_account_last_name}
                          {", "}
                          {item.user_account_first_name}
                          {isCurrentUser && (
                            <span className="flex items-center gap-2">
                              (You)
                            </span>
                          )}
                        </td>
                        <td className="">{item.user_account_email}</td>
                        <td className="capitalize">{item.role_name}</td>
                        <td>
                          <div className="flex items-center justify-end right-5 gap-3">
                            {item.user_account_is_active == 1 ? (
                              <>
                                <button
                                  type="button"
                                  className="btn-action-table tooltip-action-table"
                                  data-tooltip="Edit"
                                  onClick={() => handleEdit(item)}
                                >
                                  <FaEdit className="h-3 w-3" />
                                </button>
                                <button
                                  type="button"
                                  className="btn-action-table tooltip-action-table"
                                  data-tooltip="Suspend"
                                  onClick={() => handleSuspend(item)}
                                >
                                  <FaUserAltSlash className="h-3 w-3" />
                                </button>
                                <button
                                  type="button"
                                  className="btn-action-table tooltip-action-table"
                                  data-tooltip="Reset"
                                  onClick={() => handleReset(item)}
                                >
                                  <FaKey className="h-3 w-3" />
                                </button>
                              </>
                            ) : (
                              <>
                                <button
                                  type="button"
                                  className="btn-action-table tooltip-action-table"
                                  data-tooltip="Restore"
                                  onClick={() => handleRestore(item)}
                                >
                                  <FaHistory className="h-3 w-3" />
                                </button>
                                <button
                                  type="button"
                                  className="btn-action-table tooltip-action-table"
                                  data-tooltip="Delete"
                                  onClick={() => handleDelete(item)}
                                >
                                  <FaTrash className="h-3 w-3" />
                                </button>
                              </>
                            )}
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
          mysqlApiRestore={`${apiVersion}/user-account/active/${dataItem?.user_account_aid}`}
          msg={`Are you sure you want to restore`}
          successMsg={"Restored successfully."}
          item={dataItem}
          queryKey={"user-account"}
        />
      )}
      {store.isDelete && (
        <ModalDelete
          mysqlApiDelete={`${apiVersion}/user-account/${dataItem?.user_account_aid}`}
          msg={`Are you sure you want to delete`}
          successMsg={"Deleted successfully."}
          item={dataItem}
          queryKey={"user-account"}
        />
      )}
      {isSuspended && (
        <ModalSuspend
          mysqlApiArchive={`${apiVersion}/user-account/active/${dataItem?.user_account_aid}`}
          msg={"Are you sure you want to suspend user?"}
          item={dataItem?.user_account_email}
          dataItem={dataItem}
          queryKey={"user-account"}
          setSuspended={setSuspended}
        />
      )}
      {isReset && (
        <ModalReset
          setReset={setReset}
          mysqlApiReset={`${apiVersion}/user-account/reset`}
          msg={"Are you sure you want to reset the password of this user?"}
          item={dataItem?.user_account_email}
          dataItem={dataItem}
          queryKey={"user-account"}
        />
      )}
    </>
  );
};

export default UserAccountList;
