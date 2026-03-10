import React, { useState } from "react";
import { FiMail, FiTrash2, FiCheckCircle, FiClock } from "react-icons/fi";
import AddAdminEmailModal from "../../Components/Modal/Settings/Notification/Addadminemailmodal";
import DeleteEmailModal from "../../Components/Modal/Settings/Notification/Deleteemailmodal";

// =============================================================================
// NOTIFICATIONS PAGE — Backend Integration Notes
// =============================================================================
//
// 1. FETCHING EMAILS
//    Replace MOCK_EMAILS with:
//    useEffect(() => {
//      fetch("/api/notifications/emails")
//        .then(r => r.json())
//        .then(setRows);
//    }, []);
//
// 2. ROW SHAPE (from API):
//    {
//      id:       number,
//      email:    string,
//      label:    string,    // e.g. "Primary Admin Email", "Secondary Contact"
//      verified: boolean,   // true = show "Verified", false = "Pending Verification"
//    }
//
// 3. ADD:    POST   /api/notifications/emails  body: { email }
//    Backend should auto-send a verification email.
//
// 4. DELETE: DELETE /api/notifications/emails/:id
//
// =============================================================================

const MOCK_EMAILS = [
  {
    id: 1,
    email: "admin@kaleidoscope.com",
    label: "Primary Admin Email",
    verified: true,
  },
  {
    id: 2,
    email: "operations@kaleidoscope.com",
    label: "Secondary Contact",
    verified: true,
  },
  {
    id: 3,
    email: "security-desk@kaleidoscope.com",
    label: "Alert Group",
    verified: false,
  },
];

// ── Email Row ─────────────────────────────────────────────────────────────────
const EmailRow = ({ row, onDelete }) => (
  <div
    className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-50 last:border-0
    hover:bg-slate-50/60 transition-colors duration-100 group"
  >
    {/* Mail icon */}
    <div className="size-8 rounded-xl bg-slate-100 flex items-center justify-center shrink-0">
      <FiMail size={14} className="text-slate-400" />
    </div>

    {/* Email + meta */}
    <div className="flex-1 min-w-0">
      <p className="text-xs font-semibold text-slate-800 truncate leading-tight">
        {row.email}
      </p>
      <div className="flex items-center gap-1.5 mt-0.5">
        <span className="text-[10px] text-slate-400">{row.label}</span>
        <span className="text-slate-300">·</span>
        {row.verified ? (
          <div className="flex items-center gap-1">
            <FiCheckCircle size={10} className="text-emerald-500" />
            <span className="text-[10px] text-emerald-600 font-medium">
              Verified
            </span>
          </div>
        ) : (
          <div className="flex items-center gap-1">
            <FiClock size={10} className="text-amber-500" />
            <span className="text-[10px] text-amber-600 font-medium">
              Pending Verification
            </span>
          </div>
        )}
      </div>
    </div>

    {/* Delete */}
    <button
      onClick={() => onDelete(row)}
      className="size-7 rounded-lg flex items-center justify-center text-slate-300 hover:text-red-500 hover:bg-red-50 transition-all duration-150"
      title="Remove email"
    >
      <FiTrash2 size={13} />
    </button>
  </div>
);

// ── Notifications Page ────────────────────────────────────────────────────────
const Notifications = () => {
  const [rows, setRows] = useState(MOCK_EMAILS);
  const [addOpen, setAddOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const handleAdd = async (email) => {
    // TODO: POST /api/notifications/emails
    setRows((prev) => [
      ...prev,
      { id: Date.now(), email, label: "New Contact", verified: false },
    ]);
  };

  const handleDelete = async () => {
    // TODO: DELETE /api/notifications/emails/:deleteTarget.id
    setRows((prev) => prev.filter((r) => r.id !== deleteTarget.id));
    setDeleteTarget(null);
  };

  return (
    <div className="flex flex-col h-full bg-slate-50 overflow-y-auto">
      <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-screen-xl mx-auto w-full space-y-5">
        {/* ── Card ── */}
        <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden">
          {/* Card header */}
          <div className="flex items-start justify-between gap-4 px-5 py-4 border-b border-slate-100 flex-wrap">
            <div>
              <h1 className="text-sm font-bold text-slate-800">
                Admin Email Addresses
              </h1>
              <p className="text-xs text-slate-400 mt-0.5">
                System alerts will be sent to these verified addresses.
              </p>
            </div>
            <button
              onClick={() => setAddOpen(true)}
              className="flex items-center gap-2 px-4 py-2 bg-primary text-white text-xs font-semibold
                rounded-xl hover:bg-primary/90 transition-all duration-150 shadow-sm shrink-0"
            >
              + Add another email
            </button>
          </div>

          {/* Email list */}
          {rows.length === 0 ? (
            <div className="px-5 py-12 text-center text-sm text-slate-400">
              No email addresses added yet.
            </div>
          ) : (
            rows.map((row) => (
              <EmailRow
                key={row.id}
                row={row}
                onDelete={(r) => setDeleteTarget(r)}
              />
            ))
          )}
        </div>
      </div>

      {/* ── Modals ── */}
      <AddAdminEmailModal
        isOpen={addOpen}
        onClose={() => setAddOpen(false)}
        onSave={handleAdd}
      />

      <DeleteEmailModal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        email={deleteTarget?.email}
      />
    </div>
  );
};

export default Notifications;
