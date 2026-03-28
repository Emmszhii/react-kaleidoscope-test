import useQueryData from "@/components/custom-hooks/useQueryData";
import {
  apiVersion,
  isEmptyItem,
} from "@/components/helpers/functions-general";
import { StatusBadge } from "@/components/pages/admin/Components/Table/Table";
import ModalArchive from "@/components/partials/modals/ModalArchive";
import ModalDeleteAssociated from "@/components/partials/modals/ModalDeleteAssociated";
import ModalRestore from "@/components/partials/modals/ModalRestore";
import NoData from "@/components/partials/NoData";
import ServerError from "@/components/partials/ServerError";
import FetchingSpinner from "@/components/partials/spinners/FetchingSpinner";
import TableLoading from "@/components/partials/spinners/TableLoading";
import {
  setIsAdd,
  setIsArchive,
  setIsDelete,
  setIsRestore,
} from "@/store/StoreAction";
import { StoreContext } from "@/store/StoreContext";
import React from "react";
import { FiArchive, FiEdit2, FiPlus, FiTrash2 } from "react-icons/fi";
import { MdOutlineSettingsBackupRestore } from "react-icons/md";

const RolesList = ({ setItemEdit, itemEdit }) => {
  const { store, dispatch } = React.useContext(StoreContext);
  const [dataItem, setDataItem] = React.useState(null);
  let counter = 1;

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

  const handleAdd = () => {
    setItemEdit(null);
    dispatch(setIsAdd(true));
  };

  const handleEdit = (item) => {
    setItemEdit(item);
    dispatch(setIsAdd(true));
  };

  const handleArchive = (item) => {
    setDataItem(item);
    dispatch(setIsArchive(true));
  };

  const handleRestore = (item) => {
    setDataItem(item);
    dispatch(setIsRestore(true));
  };

  const handleDelete = (item) => {
    setDataItem(item);
    dispatch(setIsDelete(true));
  };

  return (
    <>
      {/* ── Header ── */}
      <div className="flex items-start justify-between gap-4 flex-wrap pb-6">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-dark-900 tracking-tight">
            Roles
          </h1>
          <p className="text-xs sm:text-sm text-dark-400 mt-1">
            Create and manage access levels for your team. Assign permissions to
            roles to control what users can see and do in the dashboard.
          </p>
        </div>
        <button
          onClick={handleAdd}
          className="flex items-center gap-2 px-4 py-2.5 bg-primary text-white text-sm font-semibold
                      rounded-xl hover:bg-primary/90 transition-all duration-150 shadow-sm shrink-0"
        >
          <FiPlus size={14} />
          Add New Role
        </button>
      </div>

      {/* ── Roles Table ── */}
      {/* columnTable */}
      <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden relative">
        {isFetching && !isLoading && <FetchingSpinner />}
        {/* Column headers */}
        <div className="grid grid-cols-[1fr_auto] py-3 border-b border-slate-100 bg-slate-50/60">
          <div className="flex gap-10">
            <span className="text-[10px] pl-10 font-bold uppercase tracking-widest text-dark-400">
              Status
            </span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-dark-400">
              Role Name
            </span>
          </div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-dark-400 pr-4">
            Actions
          </span>
        </div>
        {isLoading ? (
          <div className="p-4">
            <TableLoading cols={2} count={20} />
          </div>
        ) : error ? (
          <div>
            <ServerError />
          </div>
        ) : roles?.count == 0 ? (
          <div>
            <NoData />
          </div>
        ) : (
          roles?.data.map((item, key) => {
            return (
              <React.Fragment key={key}>
                <div className="flex items-start justify-between gap-4 px-4 py-4 border-b border-slate-50 last:border-0 hover:bg-slate-50/60 transition-colors duration-100 group">
                  <div className="flex items-start gap-3 min-w-0">
                    {/* Icon */}
                    <div className="min-w-24">
                      <span className="pr-2">{counter++}. </span>
                      <StatusBadge
                        status={
                          item.role_is_active == 1 ? "Active" : "Inactive"
                        }
                      />
                    </div>
                    {/* Text */}
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-dark-800 leading-tight">
                        {item.role_name}
                      </p>
                      <p className="text-[11px] text-dark-400 mt-0.5 leading-relaxed">
                        {item.role_description}
                      </p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-1 shrink-0 mt-0.5">
                    {item.role_is_active ? (
                      <>
                        <button
                          onClick={() => handleEdit(item)}
                          className="size-7 rounded-lg flex items-center justify-center text-dark-400hover:text-primary hover:bg-primary/5 transition-all duration-150"
                          title="Edit role"
                        >
                          <FiEdit2 size={13} />
                        </button>
                        <button
                          onClick={() => handleArchive(item)}
                          className="size-7 rounded-lg flex items-center justify-center text-dark-400hover:text-primary hover:bg-primary/5 transition-all duration-150"
                          title="Edit role"
                        >
                          <FiArchive size={13} />
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => handleRestore(item)}
                          className="size-7 rounded-lg flex items-center justify-center text-dark-400hover:text-primary hover:bg-primary/5 transition-all duration-150"
                          title="Edit role"
                        >
                          <MdOutlineSettingsBackupRestore size={13} />
                        </button>
                        <button
                          onClick={() => handleDelete(item)}
                          className={`size-7 rounded-lg flex items-center justify-center transition-all duration-150 text-dark-400 hover:text-red-500 hover:bg-red-50`}
                          title={"Delete role"}
                        >
                          <FiTrash2 size={13} />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </React.Fragment>
            );
          })
        )}
      </div>

      {store.isArchive && (
        <ModalArchive
          mysqlApiArchive={`${apiVersion}/roles/active/${dataItem?.role_aid}`}
          msg={`Are you sure you want to archive?`}
          successMsg={`Archive successfully.`}
          item={dataItem}
          queryKey={"roles"}
        />
      )}

      {store.isRestore && (
        <ModalRestore
          mysqlApiRestore={`${apiVersion}/roles/active/${dataItem?.role_aid}`}
          msg={`Are you sure you want to restore`}
          successMsg={"Restored successfully."}
          item={dataItem}
          queryKey={"roles"}
        />
      )}

      {store.isDelete && (
        <ModalDeleteAssociated
          mysqlApiAssociated={`${apiVersion}/roles/is-associated/${dataItem?.role_aid}`}
          mysqlApiAssociatedKey={`${apiVersion}/roles/is-associated/${dataItem?.role_aid}`}
          mysqlApiDelete={`${apiVersion}/roles/${dataItem?.role_aid}`}
          msg={`Are you sure you want to delete`}
          successMsg={"Deleted successfully."}
          item={dataItem}
          queryKey={"roles"}
        />
      )}
    </>
  );
};

export default RolesList;
