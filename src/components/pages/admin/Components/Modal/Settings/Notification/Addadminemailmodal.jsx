import React, { useState } from "react";
import { FiMail } from "react-icons/fi";
import Modal from "../../../../../../helpers/Modal";

// =============================================================================
// ADD ADMIN EMAIL MODAL — Backend Integration Notes
// =============================================================================
//
// PROPS:
//   isOpen    boolean        — controls visibility
//   onClose   () => void     — closes modal
//   onSave    (email) => void — called with the email string on submit
//
// API CALL:
//   POST /api/notifications/emails  body: { email }
//   On success: add the new entry to the list with status "Pending Verification".
//   The backend should send a verification email to the address.
//
// =============================================================================

const AddAdminEmailModal = ({ isOpen, onClose, onSave }) => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  const handleSave = async () => {
    if (!isValid) return;
    setLoading(true);
    await onSave?.(email.trim());
    setLoading(false);
    setEmail("");
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="md" hideHeader>
      <div className="flex flex-col">
        {/* Header */}
        <div className="flex items-start justify-between px-6 pt-5 pb-4 border-b border-slate-100">
          <div>
            <h2 className="text-sm font-bold text-dark-800">Add Admin Email</h2>
            <p className="text-xs text-dark-400 mt-0.5 max-w-[300px]">
              Enter the email address of the administrator who should receive
              system notifications and alerts.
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
        <div className="px-6 py-5">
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
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSave()}
                placeholder="e.g. admin@kaleidoscope.com"
                className="w-full pl-9 pr-4 py-2.5 text-sm bg-white border border-slate-200 rounded-xl
                  text-dark-700 placeholder:text-dark-400 focus:outline-none focus:border-primary/40 transition-colors"
              />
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
            Add Email
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default AddAdminEmailModal;
