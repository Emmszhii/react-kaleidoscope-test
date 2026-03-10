import React, { useState } from "react";
import { FiUserPlus, FiRefreshCw, FiSlash, FiTrash2 } from "react-icons/fi";
import Table, { AvatarCell, StatusBadge } from "../../Components/Table/Table";
import AddUserModal from "../../Components/Modal/Settings/Users/Addusermodal";
import SuspendUserModal from "../../Components/Modal/Settings/Users/Suspendusermodal";
import DeleteUserModal from "../../Components/Modal/Settings/Users/Deleteusermodal";
import ResetPasswordModal from "../../Components/Modal/Settings/Users/Resetpasswordmodal";

// =============================================================================
// USERS PAGE — Backend Integration Notes
// =============================================================================
//
// 1. FETCHING USERS
//    Replace MOCK_USERS with:
//    useEffect(() => {
//      setLoading(true);
//      fetch("/api/users")
//        .then(r => r.json())
//        .then((data) => { setRows(data); setLoading(false); });
//    }, []);
//
// 2. ROW SHAPE (from API):
//    { id, name, email, role, status: "Active"|"Suspended" }
//
// 3. ADD:            POST   /api/users
// 4. SUSPEND:        PUT    /api/users/:id/suspend
// 5. DELETE:         DELETE /api/users/:id
// 6. RESET PASSWORD: POST   /api/users/:id/reset-password  body: { notifyManager }
//
// =============================================================================

const MOCK_USERS = [
  {
    id: 1,
    name: "Alex Johnson",
    email: "alex.j@kaleidoscope.com",
    role: "Admin",
    status: "Active",
  },
  {
    id: 2,
    name: "Sarah Smith",
    email: "sarah.s@kaleidoscope.com",
    role: "Student",
    status: "Active",
  },
  {
    id: 3,
    name: "Michael Ros",
    email: "michael.r@kaleidoscope.com",
    role: "Student",
    status: "Suspended",
  },
  {
    id: 4,
    name: "Emily Chen",
    email: "emily.c@kaleidoscope.com",
    role: "Student",
    status: "Active",
  },
];

// ── Column definitions ────────────────────────────────────────────────────────
const buildColumns = ({ onSuspend, onDelete, onReset }) => [
  {
    key: "name",
    label: "User Profile",
    render: (val, row) => <AvatarCell name={val} sub={row.email} />,
  },
  {
    key: "role",
    label: "Role",
    width: "110px",
    render: (val) => (
      <span className="text-xs font-medium text-dark-600">{val}</span>
    ),
  },
  {
    key: "status",
    label: "Status",
    width: "110px",
    render: (val) => <StatusBadge status={val} />,
  },
  {
    key: "actions",
    label: "Actions",
    width: "100px",
    render: (_, row) => (
      <div className="flex items-center gap-1">
        {/* Reset password */}
        <button
          onClick={() => onReset(row)}
          className="size-7 rounded-lg flex items-center justify-center text-dark-400
            hover:text-primary hover:bg-primary/5 transition-all duration-150"
          title="Reset password"
        >
          <FiRefreshCw size={13} />
        </button>
        {/* Suspend / Reactivate */}
        <button
          onClick={() => onSuspend(row)}
          className={`size-7 rounded-lg flex items-center justify-center transition-all duration-150
            ${
              row.status === "Suspended"
                ? "text-emerald-500 hover:bg-emerald-50"
                : "text-dark-400 hover:text-amber-500 hover:bg-amber-50"
            }`}
          title={row.status === "Suspended" ? "Reactivate" : "Suspend"}
        >
          <FiSlash size={13} />
        </button>
        {/* Delete */}
        <button
          onClick={() => onDelete(row)}
          className="size-7 rounded-lg flex items-center justify-center text-dark-400
            hover:text-red-500 hover:bg-red-50 transition-all duration-150"
          title="Delete user"
        >
          <FiTrash2 size={13} />
        </button>
      </div>
    ),
  },
];

// ── Users Page ────────────────────────────────────────────────────────────────
const Users = () => {
  const [rows, setRows] = useState(MOCK_USERS);
  const [addOpen, setAddOpen] = useState(false);
  const [suspendTarget, setSuspendTarget] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [resetTarget, setResetTarget] = useState(null);

  // ── Handlers ───────────────────────────────────────────────────────────────
  const handleAdd = async (data) => {
    // TODO: POST /api/users
    setRows((prev) => [
      ...prev,
      {
        id: Date.now(),
        name: data.fullName,
        email: data.email,
        role: data.role,
        status: "Active",
      },
    ]);
  };

  const handleSuspend = async () => {
    // TODO: PUT /api/users/:suspendTarget.id/suspend (or /reactivate)
    setRows((prev) =>
      prev.map((r) =>
        r.id === suspendTarget.id
          ? { ...r, status: r.status === "Suspended" ? "Active" : "Suspended" }
          : r,
      ),
    );
    setSuspendTarget(null);
  };

  const handleDelete = async () => {
    // TODO: DELETE /api/users/:deleteTarget.id
    setRows((prev) => prev.filter((r) => r.id !== deleteTarget.id));
    setDeleteTarget(null);
  };

  const handleReset = async ({ notifyManager }) => {
    // TODO: POST /api/users/:resetTarget.id/reset-password  body: { notifyManager }
    console.log(
      "Reset password for",
      resetTarget?.id,
      "notifyManager:",
      notifyManager,
    );
  };

  const COLUMNS = buildColumns({
    onSuspend: (row) => setSuspendTarget(row),
    onDelete: (row) => setDeleteTarget(row),
    onReset: (row) => setResetTarget(row),
  });

  return (
    <div className="flex flex-col h-full bg-slate-50 overflow-y-auto">
      <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-screen-xl mx-auto w-full space-y-5">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-dark-900 tracking-tight">
              Users
            </h1>
            <p className="text-xs sm:text-sm text-dark-400 mt-1">
              Manage team members and their account access levels.
            </p>
          </div>
          <button
            onClick={() => setAddOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-primary text-white text-sm font-semibold
              rounded-xl hover:bg-primary/90 transition-all duration-150 shadow-sm shrink-0"
          >
            <FiUserPlus size={14} />
            Add User
          </button>
        </div>

        {/* Table */}
        <Table columns={COLUMNS} rows={rows} emptyMessage="No users found." />

        {/* Row count */}
        <p className="text-[11px] text-dark-400">
          Showing 1–{rows.length} of {rows.length} users
        </p>
      </div>

      {/* ── Modals ── */}
      <AddUserModal
        isOpen={addOpen}
        onClose={() => setAddOpen(false)}
        onSave={handleAdd}
      />

      <SuspendUserModal
        isOpen={!!suspendTarget}
        onClose={() => setSuspendTarget(null)}
        onConfirm={handleSuspend}
        user={suspendTarget}
      />

      <DeleteUserModal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        user={deleteTarget}
      />

      <ResetPasswordModal
        isOpen={!!resetTarget}
        onClose={() => setResetTarget(null)}
        onConfirm={handleReset}
        user={resetTarget}
      />
    </div>
  );
};

export default Users;
