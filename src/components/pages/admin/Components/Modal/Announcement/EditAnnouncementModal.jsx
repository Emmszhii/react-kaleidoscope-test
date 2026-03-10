import React, { useState, useEffect } from "react";
import Modal from "../../../../../helpers/Modal";

// =============================================================================
// EDIT ANNOUNCEMENT MODAL — Backend Integration Notes
// =============================================================================
//
// PROPS:
//   isOpen    boolean        — controls visibility
//   onClose   () => void     — closes modal, discards changes
//   onSave    (data) => void — called with updated payload on submit
//   row       object         — the announcement being edited
//
// PAYLOAD passed to onSave:
//   { id, title, message }
//
// API CALL (wire inside onSave in the parent):
//   await fetch(`/api/announcements/${data.id}`, {
//     method: "PUT",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({ title: data.title, message: data.message }),
//   });
//   then refresh the list.
//
// =============================================================================

const EditAnnouncementModal = ({ isOpen, onClose, onSave, row }) => {
  const [form, setForm] = useState({ title: "", message: "" });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (row) setForm({ title: row.title ?? "", message: row.message ?? "" });
  }, [row, isOpen]);

  const set = (key, val) => setForm((f) => ({ ...f, [key]: val }));

  const handleSave = async () => {
    if (!form.title.trim() || !form.message.trim()) return;
    setLoading(true);
    await onSave?.({ id: row?.id, ...form });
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
              Edit Announcement
            </h2>
          </div>
          <button
            onClick={onClose}
            className="size-7 rounded-lg flex items-center justify-center text-dark-400
              hover:text-dark-600 hover:bg-slate-100 transition-all shrink-0"
          >
            ✕
          </button>
        </div>

        {/* Form */}
        <div className="px-6 py-5 space-y-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-dark-600">
              Announcement Title
            </label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => set("title", e.target.value)}
              placeholder="e.g. Scheduled System Maintenance"
              className="w-full px-3 py-2.5 text-sm bg-white border border-slate-200 rounded-xl
                text-dark-700 placeholder:text-dark-400 focus:outline-none focus:border-primary/40 transition-colors"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-dark-600">
              Announcement Message
            </label>
            <textarea
              value={form.message}
              onChange={(e) => set("message", e.target.value)}
              placeholder="Write your detailed message here..."
              rows={5}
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
            className="px-4 py-2 text-sm font-medium text-dark-500 hover:text-dark-700
              hover:bg-slate-100 rounded-xl transition-all duration-150"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={!form.title.trim() || !form.message.trim() || loading}
            className="flex items-center gap-2 px-5 py-2 bg-primary text-white text-sm font-semibold
              rounded-xl hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed
              transition-all duration-150 shadow-sm"
          >
            {loading && (
              <span className="size-3.5 rounded-full border-2 border-white/40 border-t-white animate-spin" />
            )}
            Save Changes
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default EditAnnouncementModal;
