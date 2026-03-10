import React, { useState } from "react";
import { FiAlertTriangle, FiShield } from "react-icons/fi";
import Modal from "../../../../../../helpers/Modal";

// =============================================================================
// DELETE ROLE MODAL — Backend Integration Notes
// =============================================================================
//
// PROPS:
//   isOpen      boolean    — controls visibility
//   onClose     () => void — cancels
//   onConfirm   () => void — fires on confirm
//   role?       object     — { id, name }
//
// API CALL:
//   DELETE /api/roles/:role.id
//   On success: remove the row from the list and close modal.
//
// NOTE: Roles with active assigned users should be blocked server-side.
//   Return a 409 and display an error toast if users are still assigned.
//
// =============================================================================

const DeleteRoleModal = ({ isOpen, onClose, onConfirm, role }) => {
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
        <div className="size-11 rounded-2xl bg-red-50 flex items-center justify-center">
          <FiAlertTriangle size={20} className="text-red-500" />
        </div>

        {/* Copy */}
        <div className="space-y-1.5">
          <h2 className="text-sm font-bold text-dark-800">Delete Role</h2>
          <p className="text-xs text-dark-400 leading-relaxed max-w-[250px]">
            Are you sure you want to delete this role? This action cannot be
            undone. All users currently assigned to this role will lose their
            associated permissions.
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-2.5 w-full">
          <button
            onClick={handleConfirm}
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-red-500
              text-white text-sm font-semibold rounded-xl hover:bg-red-600
              disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm"
          >
            {loading && (
              <span className="size-3.5 rounded-full border-2 border-white/40 border-t-white animate-spin" />
            )}
            Delete Role
          </button>
          <button
            onClick={onClose}
            className="w-full px-4 py-2 text-sm font-medium text-dark-500 hover:text-dark-700
              hover:bg-slate-100 rounded-xl transition-all duration-150"
          >
            Cancel
          </button>
        </div>

        {/* Security note */}
        <div className="flex items-center gap-1.5 text-[10px] text-dark-400">
          <FiShield size={11} />
          <span>Security Confirmation</span>
        </div>
      </div>
    </Modal>
  );
};

export default DeleteRoleModal;
