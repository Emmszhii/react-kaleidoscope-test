import React, { useState } from "react";
import { FiRefreshCw, FiSend } from "react-icons/fi";
import Modal from "../../../../../../helpers/Modal";

// =============================================================================
// RESET PASSWORD MODAL — Backend Integration Notes
// =============================================================================
//
// PROPS:
//   isOpen      boolean    — controls visibility
//   onClose     () => void — cancels
//   onConfirm   () => void — fires on confirm
//   user?       object     — { id, name, email }
//
// API CALL:
//   POST /api/users/:user.id/reset-password
//   On success: show a toast/confirmation and close modal.
//
// NOTE:
//   The checkbox "Send link to the manager in 24 hours for security purposes"
//   can be sent as an additional flag: { notifyManager: boolean }
//
// =============================================================================

const ResetPasswordModal = ({ isOpen, onClose, onConfirm, user }) => {
  const [notifyManager, setNotifyManager] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleConfirm = async () => {
    setLoading(true);
    await onConfirm?.({ notifyManager });
    setLoading(false);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="sm" hideHeader>
      <div className="flex flex-col px-6 py-8 gap-5">
        {/* Icon + heading */}
        <div className="flex flex-col items-center text-center gap-3">
          <div className="size-11 rounded-2xl bg-primary/10 flex items-center justify-center">
            <FiRefreshCw size={18} className="text-primary" />
          </div>
          <div className="space-y-1.5">
            <h2 className="text-sm font-bold text-dark-800">
              Send Password Reset?
            </h2>
            <p className="text-xs text-dark-400 leading-relaxed max-w-[240px]">
              An email with a secure link to reset their password will be sent
              to{" "}
              <span className="font-medium text-dark-600">
                {user?.email ?? "the user"}
              </span>
              . The admin cannot change passwords directly for security.
            </p>
          </div>
        </div>

        {/* Notify manager checkbox */}
        <label className="flex items-start gap-2.5 cursor-pointer select-none group">
          <div
            onClick={() => setNotifyManager((v) => !v)}
            className={`mt-0.5 size-4 rounded shrink-0 border flex items-center justify-center transition-all
              ${notifyManager ? "bg-primary border-primary" : "border-slate-300 bg-white group-hover:border-primary/50"}`}
          >
            {notifyManager && (
              <svg width="8" height="6" viewBox="0 0 8 6" fill="none">
                <path
                  d="M1 3L3 5L7 1"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </div>
          <span className="text-[11px] text-dark-500 leading-relaxed">
            Send link to the manager in 24 hours for security purposes.
          </span>
        </label>

        {/* Actions */}
        <div className="flex flex-col gap-2.5">
          <button
            onClick={handleConfirm}
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-primary
              text-white text-sm font-semibold rounded-xl hover:bg-primary/90
              disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm"
          >
            {loading ? (
              <span className="size-3.5 rounded-full border-2 border-white/40 border-t-white animate-spin" />
            ) : (
              <FiSend size={13} />
            )}
            Send Reset Email
          </button>
          <button
            onClick={onClose}
            className="w-full px-4 py-2 text-sm font-medium text-dark-500 hover:text-dark-700
              hover:bg-slate-100 rounded-xl transition-all duration-150"
          >
            Cancel
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default ResetPasswordModal;
