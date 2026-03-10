import React, { useState } from "react";
import { FiAlertTriangle } from "react-icons/fi";
import Modal from "../../../../../helpers/Modal";

// =============================================================================
// DELETE ANSWER MODAL — Backend Integration Notes
// =============================================================================
//
// PROPS:
//   isOpen      boolean        — controls visibility
//   onClose     () => void     — cancels, closes modal
//   onConfirm   () => void     — fires when "Delete Answer" is confirmed
//   rowId?      number|string  — the ID of the answer being deleted
//
// API CALL (wire inside onConfirm in the parent):
//   await fetch(`/api/chatbot/keywords/${rowId}`, { method: "DELETE" });
//   then refresh the list and close the modal.
//
// USAGE in ChatbotManagement.jsx:
//   const [deleteTarget, setDeleteTarget] = useState(null);
//
//   // In COLUMNS actions render:
//   <button onClick={() => setDeleteTarget(row.id)}>
//     <FiTrash2 />
//   </button>
//
//   <DeleteAnswerModal
//     isOpen={!!deleteTarget}
//     onClose={() => setDeleteTarget(null)}
//     onConfirm={async () => {
//       await fetch(`/api/chatbot/keywords/${deleteTarget}`, { method: "DELETE" });
//       setDeleteTarget(null);
//       // refresh list
//     }}
//   />
//
// =============================================================================

const DeleteAnswerModal = ({ isOpen, onClose, onConfirm }) => {
  const [loading, setLoading] = useState(false);

  const handleConfirm = async () => {
    setLoading(true);
    await onConfirm?.();
    setLoading(false);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="sm" hideHeader>
      <div className="flex flex-col items-center text-center px-6 py-8 gap-4">
        {/* Icon */}
        <div className="size-12 rounded-2xl bg-red-50 flex items-center justify-center">
          <FiAlertTriangle size={22} className="text-red-500" />
        </div>

        {/* Copy */}
        <div className="space-y-1.5">
          <h2 className="text-sm font-bold text-dark-800 leading-snug">
            Are you sure you want to delete this answer?
          </h2>
          <p className="text-xs text-dark-400 leading-relaxed max-w-[260px]">
            This action cannot be undone. The trigger phrases and its associated
            response will be permanently removed.
          </p>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-center gap-3 pt-1 w-full">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2.5 text-sm font-medium text-dark-600 bg-white
              border border-slate-200 rounded-xl hover:bg-slate-50 transition-all duration-150"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            disabled={loading}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-red-500
              text-white text-sm font-semibold rounded-xl hover:bg-red-600
              disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-150 shadow-sm"
          >
            {loading && (
              <span className="size-3.5 rounded-full border-2 border-white/40 border-t-white animate-spin" />
            )}
            Delete Answer
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default DeleteAnswerModal;
