import React, { useState } from "react";
import { FiUser, FiMail, FiChevronDown, FiInfo } from "react-icons/fi";
import Modal from "../../../../../../helpers/Modal";

// =============================================================================
// ADD USER MODAL — Backend Integration Notes
// =============================================================================
//
// PROPS:
//   isOpen    boolean        — controls visibility
//   onClose   () => void     — closes modal
//   onSave    (data) => void — called with form payload on submit
//
// PAYLOAD passed to onSave:
//   { fullName: string, email: string, role: string }
//
// API CALL:
//   POST /api/users  body: payload
//   On success: refresh the users list.
//
// ROLES (from API):
//   Replace the static ROLES array with a fetch to /api/roles if dynamic.
//
// =============================================================================

const ROLES = ["Admin", "Student", "Moderator", "Viewer"];

const AddUserModal = ({ isOpen, onClose, onSave }) => {
  const [form, setForm] = useState({ fullName: "", email: "", role: "" });
  const [loading, setLoading] = useState(false);
  const [roleOpen, setRoleOpen] = useState(false);

  const set = (key, val) => setForm((f) => ({ ...f, [key]: val }));
  const isValid = form.fullName.trim() && form.email.trim() && form.role;

  const handleSave = async () => {
    if (!isValid) return;
    setLoading(true);
    await onSave?.(form);
    setLoading(false);
    setForm({ fullName: "", email: "", role: "" });
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="md" hideHeader>
      <div className="flex flex-col">
        {/* Header */}
        <div className="flex items-start justify-between px-6 pt-5 pb-4 border-b border-slate-100">
          <div>
            <h2 className="text-sm font-bold text-dark-800">Add New User</h2>
            <p className="text-xs text-dark-400 mt-0.5">
              Enter details to create a new member to Kaleidoscope.
            </p>
          </div>
          <button
            onClick={onClose}
            className="size-7 rounded-lg flex items-center justify-center text-dark-400 hover:text-dark-600 hover:bg-slate-100 transition-all shrink-0"
          >
            ✕
          </button>
        </div>

        {/* Form */}
        <div className="px-6 py-5 space-y-4">
          {/* Full Name */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-dark-600">
              Full Name
            </label>
            <div className="relative">
              <FiUser
                size={13}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-dark-400 pointer-events-none"
              />
              <input
                type="text"
                value={form.fullName}
                onChange={(e) => set("fullName", e.target.value)}
                placeholder="e.g. Alex Thompson"
                className="w-full pl-9 pr-4 py-2.5 text-sm bg-white border border-slate-200 rounded-xl
                  text-dark-700 placeholder:text-dark-400 focus:outline-none focus:border-primary/40 transition-colors"
              />
            </div>
          </div>

          {/* Email */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-dark-600">
              Email Address
            </label>
            <div className="relative">
              <FiMail
                size={13}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-dark-400 pointer-events-none"
              />
              <input
                type="email"
                value={form.email}
                onChange={(e) => set("email", e.target.value)}
                placeholder="alex@kaleidoscope.com"
                className="w-full pl-9 pr-4 py-2.5 text-sm bg-white border border-slate-200 rounded-xl
                  text-dark-700 placeholder:text-dark-400 focus:outline-none focus:border-primary/40 transition-colors"
              />
            </div>
          </div>

          {/* Role dropdown */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-dark-600">Role</label>
            <div className="relative">
              <button
                onClick={() => setRoleOpen((v) => !v)}
                className={`w-full flex items-center justify-between px-3 py-2.5 text-sm border rounded-xl
                  bg-white transition-colors focus:outline-none
                  ${form.role ? "text-dark-700 border-slate-200" : "text-dark-400 border-slate-200"}
                  hover:border-slate-300`}
              >
                {form.role || "Select a role"}
                <FiChevronDown
                  size={13}
                  className={`text-dark-400 transition-transform ${roleOpen ? "rotate-180" : ""}`}
                />
              </button>
              {roleOpen && (
                <div className="absolute left-0 right-0 top-full mt-1.5 bg-white border border-slate-100 rounded-xl shadow-lg z-20 py-1 overflow-hidden">
                  {ROLES.map((r) => (
                    <button
                      key={r}
                      onClick={() => {
                        set("role", r);
                        setRoleOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2 text-sm transition-colors
                        ${form.role === r ? "bg-primary/5 text-primary font-semibold" : "text-dark-600 hover:bg-slate-50"}`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              )}
            </div>
            {/* Info note */}
            <div className="flex items-start gap-2 bg-sky-50 border border-sky-100 rounded-xl px-3 py-2.5 mt-1">
              <FiInfo size={13} className="text-sky-400 mt-0.5 shrink-0" />
              <p className="text-[11px] text-sky-600 leading-relaxed">
                The user will receive an invitation link to reset their
                password. Their role determines which parts of Kaleidoscope they
                can access.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-slate-100 rounded-b-2xl">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-dark-500 hover:text-dark-700 hover:bg-slate-100 rounded-xl transition-all duration-150"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={!isValid || loading}
            className="flex items-center gap-2 px-5 py-2 bg-primary text-white text-sm font-semibold
              rounded-xl hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm"
          >
            {loading && (
              <span className="size-3.5 rounded-full border-2 border-white/40 border-t-white animate-spin" />
            )}
            + Add User
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default AddUserModal;
