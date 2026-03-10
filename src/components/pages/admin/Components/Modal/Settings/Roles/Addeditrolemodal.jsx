import React, { useState, useEffect } from "react";
import Modal from "../../../../../../helpers/Modal";

// =============================================================================
// ADD / EDIT ROLE MODAL — Backend Integration Notes
// =============================================================================
//
// PROPS:
//   isOpen    boolean        — controls visibility
//   onClose   () => void     — closes modal
//   onSave    (data) => void — called with payload on submit
//   row?      object         — if provided, pre-fills form (edit mode)
//
// PAYLOAD passed to onSave:
//   { name: string, description: string, id?: number }
//
// API CALLS:
//   ADD:  POST /api/roles          body: { name, description }
//   EDIT: PUT  /api/roles/:row.id  body: { name, description }
//
// =============================================================================

const AddEditRoleModal = ({ isOpen, onClose, onSave, row }) => {
  const isEdit = !!row;
  const [form, setForm] = useState({ name: "", description: "" });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setForm(
      row
        ? { name: row.name ?? "", description: row.description ?? "" }
        : { name: "", description: "" },
    );
  }, [row, isOpen]);

  const set = (key, val) => setForm((f) => ({ ...f, [key]: val }));
  const isValid = form.name.trim() && form.description.trim();

  const handleSave = async () => {
    if (!isValid) return;
    setLoading(true);
    await onSave?.({ ...form, id: row?.id });
    setLoading(false);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="md" hideHeader>
      <div className="flex flex-col">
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
            onClick={onClose}
            className="size-7 rounded-lg flex items-center justify-center text-dark-400 hover:text-dark-600 hover:bg-slate-100 transition-all shrink-0"
          >
            ✕
          </button>
        </div>

        {/* Form */}
        <div className="px-6 py-5 space-y-4">
          <div className="flex flex-col gap-1.5">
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
            {isEdit ? "Save Changes" : "Add Role"}
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default AddEditRoleModal;
