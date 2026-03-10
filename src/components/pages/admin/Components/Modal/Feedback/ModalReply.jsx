import React, { useState } from "react";
import { FiMessageSquare, FiCpu, FiSend } from "react-icons/fi";
import Modal from "../../../../../helpers/Modal";

// =============================================================================
// FEEDBACK REPLY MODAL — Backend Integration Notes
// =============================================================================
//
// PROPS:
//   isOpen      boolean    — controls visibility
//   onClose     () => void — closes the modal
//   ticket      object     — the ticket being replied to (shape below)
//
// TICKET SHAPE (from API):
//   {
//     id:          number | string,
//     student:     { name: string, avatar?: string },
//     question:    string,    // student's original question
//     answer:      string,    // chatbot's original response
//     submittedAt: string,    // e.g. "45 minutes ago" — format server-side
//     status:      "Pending" | "Resolved",
//   }
//
// SENDING A REPLY:
//   Replace the handleSend() body with your API call:
//
//   const handleSend = async () => {
//     if (!reply.trim()) return;
//     setLoading(true);
//     await fetch(`/api/tickets/${ticket.id}/reply`, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ response: reply }),
//     });
//     setLoading(false);
//     onClose();
//     // optionally: refresh the ticket list in the parent
//   };
//
// OPENING THE MODAL (in Feedback.jsx):
//   const [selectedTicket, setSelectedTicket] = useState(null);
//
//   // In COLUMNS actions render:
//   render: (_, row) => (
//     <button onClick={() => setSelectedTicket(row)}>
//       <FiCornerUpLeft size={14} />
//     </button>
//   )
//
//   <FeedbackReplyModal
//     isOpen={!!selectedTicket}
//     onClose={() => setSelectedTicket(null)}
//     ticket={selectedTicket}
//   />
//
// =============================================================================

const ModalReply = ({ isOpen, onClose, ticket }) => {
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(false);

  if (!ticket) return null;

  const handleSend = async () => {
    if (!reply.trim()) return;
    setLoading(true);
    // TODO: replace with API call — see notes above
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    setReply("");
    onClose();
  };

  const handleDiscard = () => {
    setReply("");
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleDiscard} size="md" hideHeader>
      <div className="flex flex-col">
        {/* ── Close button (top-right, floating) ── */}
        <button
          onClick={handleDiscard}
          className="absolute top-2 right-6 size-7 rounded-lg flex items-center justify-center
            text-dark-400 hover:text-dark-600 hover:bg-slate-100 transition-all duration-150 z-10"
        >
          ✕
        </button>

        <div className="px-6 pt-10 pb-5 space-y-4">
          {/* ── Student's Question ── */}
          <div className="rounded-xl border border-slate-100 bg-slate-50/60 px-4 py-4 space-y-2">
            <div className="flex items-center gap-1.5">
              <FiMessageSquare size={11} className="text-primary" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-primary">
                Student's Question
              </span>
            </div>
            <p className="text-sm font-semibold text-dark-800 leading-snug">
              "{ticket.question}"
            </p>
            <p className="text-[11px] text-dark-400">
              Submitted {ticket.submittedAt ?? "recently"} by{" "}
              <span className="font-medium text-dark-500">
                {ticket.student?.name}
              </span>
            </p>

            {/* Chatbot's original response */}
            <div className="mt-1 rounded-lg border border-slate-200 bg-white px-3.5 py-3 space-y-1.5">
              <div className="flex items-center gap-1.5">
                <FiCpu size={11} className="text-dark-400" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-dark-400">
                  Chatbot's Original Response
                </span>
              </div>
              <p className="text-xs text-dark-600 leading-relaxed italic">
                "{ticket.answer}"
              </p>
            </div>
          </div>

          {/* ── Admin Response ── */}
          <div className="space-y-2">
            <label className="text-sm font-bold text-dark-800">
              Admin Response
            </label>
            <textarea
              value={reply}
              onChange={(e) => setReply(e.target.value)}
              placeholder="Type your detailed response here..."
              rows={5}
              className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50/60
                px-4 py-3 text-sm text-dark-700 placeholder:text-dark-400
                focus:outline-none focus:border-primary/40 focus:bg-white
                transition-all duration-150 leading-relaxed"
            />
          </div>
        </div>

        {/* ── Footer ── */}
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-slate-100 bg-white rounded-b-2xl">
          <button
            onClick={handleDiscard}
            className="px-4 py-2 text-sm font-medium text-dark-500 hover:text-dark-700
              hover:bg-slate-100 rounded-xl transition-all duration-150"
          >
            Discard
          </button>
          <button
            onClick={handleSend}
            disabled={!reply.trim() || loading}
            className="flex items-center gap-2 px-5 py-2 bg-primary text-white text-sm font-semibold
              rounded-xl hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed
              transition-all duration-150 shadow-sm"
          >
            {loading ? (
              <span className="size-3.5 rounded-full border-2 border-white/40 border-t-white animate-spin" />
            ) : (
              <FiSend size={13} />
            )}
            Send Reply
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default ModalReply;
