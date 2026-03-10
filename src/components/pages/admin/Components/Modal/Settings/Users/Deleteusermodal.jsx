import React, { useState } from "react";
import { FiAlertOctagon } from "react-icons/fi";
import Modal from "../../../../../../helpers/Modal";

// =============================================================================
// DELETE USER MODAL — Backend Integration Notes
// =============================================================================
//
// PROPS:
//   isOpen      boolean    — controls visibility
//   onClose     () => void — cancels
//   onConfirm   () => void — fires on confirm
//   user?       object     — { id, name }
//
// API CALL:
//   DELETE /api/users/:user.id
//   On success: remove the row from the list and close modal.
//
// =============================================================================

const DeleteUserModal = ({ isOpen, onClose, onConfirm, user }) => {
  const [loading, setLoading] = useState(false);

  const handleConfirm = async () => {
    setLoading(true);
    await onConfirm?.();
    setLoading(false);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="sm" hideHeader>
      <div className="flex flex-col items-center text-center px-6 py-8 gap-4">
        <div className="size-11 rounded-2xl bg-red-50 flex items-center justify-center">
          <FiAlertOctagon size={20} className="text-red-500" />
        </div>

        <div className="space-y-1.5">
          <h2 className="text-sm font-bold text-dark-800">Delete User?</h2>
          <p className="text-xs text-dark-400 leading-relaxed max-w-[240px]">
            This action cannot be undone. All data associated with
            {user?.name ? ` ${user.name}'s` : " this"} user account will be
            permanently removed.
          </p>
        </div>

        <div className="flex items-center gap-3 pt-1 w-full">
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
              disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm"
          >
            {loading && (
              <span className="size-3.5 rounded-full border-2 border-white/40 border-t-white animate-spin" />
            )}
            Delete User
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default DeleteUserModal;
