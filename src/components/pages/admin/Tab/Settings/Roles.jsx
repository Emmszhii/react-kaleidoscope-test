import React, { useState } from "react";
import {
  FiShield,
  FiEdit2,
  FiTrash2,
  FiPlus,
  FiAlertCircle,
} from "react-icons/fi";
import AddEditRoleModal from "../../Components/Modal/Settings/Roles/Addeditrolemodal.jsx";
import DeleteRoleModal from "../../Components/Modal/Settings/Roles/Deleterolemodal.jsx";

// =============================================================================
// ROLES PAGE — Backend Integration Notes
// =============================================================================
//
// 1. FETCHING ROLES
//    Replace MOCK_ROLES with:
//    useEffect(() => {
//      fetch("/api/roles")
//        .then(r => r.json())
//        .then((data) => setRows(data));
//    }, []);
//
// 2. ROW SHAPE (from API):
//    { id, name, description, userCount: number }
//    Roles with userCount > 0 should block deletion (warn in UI + reject 409 server-side).
//
// 3. ADD:    POST   /api/roles          body: { name, description }
// 4. EDIT:   PUT    /api/roles/:id      body: { name, description }
// 5. DELETE: DELETE /api/roles/:id      — blocked if users still assigned
//
// =============================================================================

const MOCK_ROLES = [
  {
    id: 1,
    name: "Admin",
    description:
      "Full access to all system features, security settings, and financial logs.",
    userCount: 2,
  },
  {
    id: 2,
    name: "Student",
    description: "Access to the student chat interface and learning materials.",
    userCount: 18,
  },
  {
    id: 3,
    name: "Support",
    description: "Manage tickets and view user profiles to assist with issues.",
    userCount: 0,
  },
];

// ── Role Row ──────────────────────────────────────────────────────────────────
const RoleRow = ({ role, onEdit, onDelete }) => {
  const isProtected = role.userCount > 0;

  return (
    <div className="flex items-start justify-between gap-4 px-4 py-4 border-b border-slate-50 last:border-0 hover:bg-slate-50/60 transition-colors duration-100 group">
      <div className="flex items-start gap-3 min-w-0">
        {/* Icon */}
        <div className="size-8 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
          <FiShield size={14} className="text-primary" />
        </div>
        {/* Text */}
        <div className="min-w-0">
          <p className="text-xs font-bold text-dark-800 leading-tight">
            {role.name}
          </p>
          <p className="text-[11px] text-dark-400 mt-0.5 leading-relaxed">
            {role.description}
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1 shrink-0 mt-0.5">
        <button
          onClick={() => onEdit(role)}
          className="size-7 rounded-lg flex items-center justify-center text-dark-400
            hover:text-primary hover:bg-primary/5 transition-all duration-150"
          title="Edit role"
        >
          <FiEdit2 size={13} />
        </button>
        <button
          onClick={() => !isProtected && onDelete(role)}
          disabled={isProtected}
          className={`size-7 rounded-lg flex items-center justify-center transition-all duration-150
            ${
              isProtected
                ? "text-dark-200 cursor-not-allowed"
                : "text-dark-400 hover:text-red-500 hover:bg-red-50"
            }`}
          title={
            isProtected ? "Cannot delete — users are assigned" : "Delete role"
          }
        >
          <FiTrash2 size={13} />
        </button>
      </div>
    </div>
  );
};

// ── Roles Page ────────────────────────────────────────────────────────────────
const Roles = () => {
  const [rows, setRows] = useState(MOCK_ROLES);
  const [editRow, setEditRow] = useState(null);
  const [addOpen, setAddOpen] = useState(false);
  const [deleteRow, setDeleteRow] = useState(null);

  const hasProtectedSelected = deleteRow?.userCount > 0;

  // ── Handlers ───────────────────────────────────────────────────────────────
  const handleSave = async (data) => {
    if (data.id) {
      // TODO: PUT /api/roles/:data.id
      setRows((prev) =>
        prev.map((r) =>
          r.id === data.id
            ? { ...r, name: data.name, description: data.description }
            : r,
        ),
      );
    } else {
      // TODO: POST /api/roles
      setRows((prev) => [
        ...prev,
        {
          id: Date.now(),
          name: data.name,
          description: data.description,
          userCount: 0,
        },
      ]);
    }
  };

  const handleDelete = async () => {
    // TODO: DELETE /api/roles/:deleteRow.id
    setRows((prev) => prev.filter((r) => r.id !== deleteRow.id));
    setDeleteRow(null);
  };

  return (
    <div className="flex flex-col h-full bg-slate-50 overflow-y-auto">
      <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-screen-xl mx-auto w-full space-y-5">
        {/* ── Header ── */}
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-dark-900 tracking-tight">
              Roles
            </h1>
            <p className="text-xs sm:text-sm text-dark-400 mt-1">
              Create and manage access levels for your team. Assign permissions
              to roles to control what users can see and do in the dashboard.
            </p>
          </div>
          <button
            onClick={() => setAddOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-primary text-white text-sm font-semibold
              rounded-xl hover:bg-primary/90 transition-all duration-150 shadow-sm shrink-0"
          >
            <FiPlus size={14} />
            Add New Role
          </button>
        </div>

        {/* ── Roles Table ── */}
        <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden">
          {/* Column headers */}
          <div className="grid grid-cols-[1fr_auto] px-4 py-3 border-b border-slate-100 bg-slate-50/60">
            <div className="flex gap-8">
              <span className="text-[10px] font-bold uppercase tracking-widest text-dark-400">
                Role Name
              </span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-dark-400">
                Description
              </span>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-dark-400">
              Actions
            </span>
          </div>

          {/* Rows */}
          {rows.length === 0 ? (
            <div className="px-4 py-12 text-center text-sm text-dark-400">
              No roles found.
            </div>
          ) : (
            rows.map((role) => (
              <RoleRow
                key={role.id}
                role={role}
                onEdit={(r) => setEditRow(r)}
                onDelete={(r) => setDeleteRow(r)}
              />
            ))
          )}

          {/* Warning if any protected roles exist */}
          {rows.some((r) => r.userCount > 0) && (
            <div className="flex items-center gap-2 px-4 py-3 bg-amber-50 border-t border-amber-100">
              <FiAlertCircle size={13} className="text-amber-500 shrink-0" />
              <p className="text-[11px] text-amber-600 font-medium">
                Roles cannot be edited or deleted while users are currently
                assigned.
              </p>
            </div>
          )}
        </div>

        {/* Row count */}
        <p className="text-[11px] text-dark-400">
          Showing 1–{rows.length} of {rows.length} roles
        </p>
      </div>

      {/* ── Modals ── */}
      <AddEditRoleModal
        isOpen={addOpen || !!editRow}
        onClose={() => {
          setAddOpen(false);
          setEditRow(null);
        }}
        row={editRow}
        onSave={handleSave}
      />

      <DeleteRoleModal
        isOpen={!!deleteRow}
        onClose={() => setDeleteRow(null)}
        onConfirm={handleDelete}
        role={deleteRow}
      />
    </div>
  );
};

export default Roles;
