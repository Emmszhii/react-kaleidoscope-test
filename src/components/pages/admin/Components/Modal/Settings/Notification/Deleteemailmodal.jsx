import React, { useState } from "react";
import { FiAlertTriangle } from "react-icons/fi";
import Modal from "../../../../../../helpers/Modal";

// =============================================================================
// DELETE EMAIL MODAL — Backend Integration Notes
// =============================================================================
//
// PROPS:
//   isOpen      boolean    — controls visibility
//   onClose     () => void — cancels
//   onConfirm   () => void — fires on confirm
//   email?      string     — the email address being removed
//
// API CALL:
//   DELETE /api/notifications/emails/:id
//   On success: remove the entry from the list and close modal.
//
// =============================================================================

const DeleteEmailModal = ({ isOpen, onClose, onConfirm, email }) => {
  const [loading, setLoading] = useState(false);

  const handleConfirm = async () => {
    setLoading(true);
    await onConfirm?.();
    setLoading(false);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="sm" hideHeader>
      <div className="flex flex-col px-6 py-7 gap-4">
        {/* Icon + heading */}
        <div className="flex items-start gap-3">
          <div className="size-9 rounded-xl bg-red-50 flex items-center justify-center shrink-0 mt-0.5">
            <FiAlertTriangle size={16} className="text-red-500" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-dark-800">
              Delete Email Address
            </h2>
            <p className="text-xs text-dark-500 mt-1 leading-relaxed">
              Are you sure you want to remove{" "}
              {email && (
                <span className="font-semibold text-dark-700">{email}</span>
              )}{" "}
              from your notification list?
            </p>
          </div>
        </div>

        {/* Warning box */}
        <div className="bg-red-50 border border-red-100 rounded-xl px-3.5 py-3">
          <p className="text-[11px] text-red-600 leading-relaxed">
            <span className="font-bold">Warning:</span> This action cannot be
            undone. This address will no longer receive critical system alerts.
          </p>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 pt-1">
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
            Delete Email
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default DeleteEmailModal;
