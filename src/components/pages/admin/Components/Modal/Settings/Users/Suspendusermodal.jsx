import React, { useState } from "react";
import { FiAlertTriangle } from "react-icons/fi";
import Modal from "../../../../../../helpers/Modal";

// =============================================================================
// SUSPEND USER MODAL — Backend Integration Notes
// =============================================================================
//
// PROPS:
//   isOpen      boolean    — controls visibility
//   onClose     () => void — cancels
//   onConfirm   () => void — fires on confirm
//   user?       object     — { id, name } of the user being suspended
//
// API CALL:
//   PUT /api/users/:user.id/suspend
//   On success: update row status to "Suspended" and close modal.
//
// =============================================================================

const SuspendUserModal = ({ isOpen, onClose, onConfirm, user }) => {
  const [loading, setLoading] = useState(false);

  const handleConfirm = async () => {
    setLoading(true);
    await onConfirm?.();
    setLoading(false);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="sm" hideHeader>
      <div className="flex flex-col items-center text-center px-6 py-8 gap-4">
        <div className="size-11 rounded-2xl bg-amber-50 flex items-center justify-center">
          <FiAlertTriangle size={20} className="text-amber-500" />
        </div>

        <div className="space-y-1.5">
          <h2 className="text-sm font-bold text-dark-800">Suspend User?</h2>
          <p className="text-xs text-dark-400 leading-relaxed max-w-[240px]">
            This will temporarily block
            {user?.name ? ` ${user.name}` : " the user"} from logging into the
            system. You can reactivate them at any time.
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
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-amber-500
              text-white text-sm font-semibold rounded-xl hover:bg-amber-600
              disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm"
          >
            {loading && (
              <span className="size-3.5 rounded-full border-2 border-white/40 border-t-white animate-spin" />
            )}
            Suspend User
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default SuspendUserModal;
