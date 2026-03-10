import React, { useState, useEffect } from "react";
import Modal from "../../../../../helpers/Modal";

// =============================================================================
// ADD / EDIT ANSWER MODAL — Backend Integration Notes
// =============================================================================
//
// Used for both creating and editing a chatbot keyword/answer entry.
//
// PROPS:
//   isOpen    boolean        — controls visibility
//   onClose   () => void     — closes the modal, discards changes
//   onSave    (data) => void — called with the form payload on submit
//   row?      object         — if provided, pre-fills the form (edit mode)
//                             if null/undefined, renders as "Add New Answer"
//
// FORM PAYLOAD passed to onSave:
//   {
//     category:  string,    // e.g. "Public"
//     keywords:  string,    // comma-separated raw string, split server-side
//     question:  string,
//     answer:    string,
//   }
//
// API CALLS (wire inside onSave in the parent):
//   ADD:  POST  /api/chatbot/keywords        body: payload
//   EDIT: PUT   /api/chatbot/keywords/:id    body: payload
//
// =============================================================================

const CATEGORIES = ["Public", "General", "Private", "Internal"];

const EMPTY_FORM = {
  category: "Public",
  keywords: "",
  question: "",
  answer: "",
};

const AddEditAnswerModal = ({ isOpen, onClose, onSave, row }) => {
  const isEdit = !!row;
  const [form, setForm] = useState(EMPTY_FORM);
  const [loading, setLoading] = useState(false);
  const charLimit = 512;

  // Pre-fill when editing
  useEffect(() => {
    if (row) {
      setForm({
        category: row.category ?? "Public",
        keywords: Array.isArray(row.keywords)
          ? row.keywords.join(", ")
          : (row.keywords ?? ""),
        question: row.question ?? "",
        answer: row.answer ?? "",
      });
    } else {
      setForm(EMPTY_FORM);
    }
  }, [row, isOpen]);

  const set = (key, val) => setForm((f) => ({ ...f, [key]: val }));

  const handleSave = async () => {
    if (!form.question.trim() || !form.answer.trim()) return;
    setLoading(true);
    await onSave?.({ ...form, id: row?.id });
    setLoading(false);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="md" hideHeader>
      <div className="flex flex-col">
        {/* ── Header ── */}
        <div className="px-6 pt-5 pb-4 border-b border-dashed border-slate-200 flex items-start justify-between gap-3">
          <div>
            <h2 className="text-sm font-bold text-dark-800">
              {isEdit ? "Edit Answer" : "Add New Answer"}
            </h2>
            <p className="text-xs text-dark-400 mt-0.5">
              {isEdit
                ? "Update how the chatbot responds to user queries."
                : "Configure how the chatbot responds to your chatbot."}
            </p>
          </div>
          <button
            onClick={onClose}
            className="size-7 rounded-lg flex items-center justify-center text-dark-400
              hover:text-dark-600 hover:bg-slate-100 transition-all shrink-0"
          >
            ✕
          </button>
        </div>

        {/* ── Form ── */}
        <div className="px-6 py-5 space-y-4">
          {/* Category + Keywords (side by side in edit, stacked in add) */}
          <div className={`flex gap-3 ${isEdit ? "flex-row" : "flex-col"}`}>
            {/* Category */}
            <div
              className={`flex flex-col gap-1.5 ${isEdit ? "w-1/2" : "w-full"}`}
            >
              <label className="text-xs font-semibold text-dark-600">
                Category
              </label>
              <div className="relative">
                <select
                  value={form.category}
                  onChange={(e) => set("category", e.target.value)}
                  className="w-full appearance-none px-3 text-sm bg-white border border-slate-200
                    rounded-xl text-dark-700 focus:outline-none focus:border-primary/40 transition-colors pr-8"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-dark-400 pointer-events-none text-xs">
                  ▾
                </span>
              </div>
            </div>

            {/* Keywords (edit only — shown inline) */}
            {isEdit && (
              <div className="flex flex-col gap-1.5 flex-1">
                <label className="text-xs font-semibold text-dark-600">
                  Keywords
                </label>
                <input
                  type="text"
                  value={form.keywords}
                  onChange={(e) => set("keywords", e.target.value)}
                  placeholder="reset, password, forgot"
                  className="w-full px-3 py-2.5 text-sm bg-white border border-slate-200 rounded-xl
                    text-dark-700 placeholder:text-dark-400 focus:outline-none focus:border-primary/40 transition-colors"
                />
              </div>
            )}
          </div>

          {/* Question */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-dark-600">
              {isEdit ? "Question Asked (Primary)" : "Question"}
            </label>
            <input
              type="text"
              value={form.question}
              onChange={(e) => set("question", e.target.value)}
              placeholder="Enter the full student question here (e.g. How do I reset my password?)"
              className="w-full px-3 py-2.5 text-sm bg-white border border-slate-200 rounded-xl
                text-dark-700 placeholder:text-dark-400 focus:outline-none focus:border-primary/40 transition-colors"
            />
          </div>

          {/* Keywords (add mode — shown separately below question) */}
          {!isEdit && (
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-dark-600">
                Keywords
              </label>
              <input
                type="text"
                value={form.keywords}
                onChange={(e) => set("keywords", e.target.value)}
                placeholder="e.g. reset, password, forgot"
                className="w-full px-3 py-2.5 text-sm bg-white border border-slate-200 rounded-xl
                  text-dark-700 placeholder:text-dark-400 focus:outline-none focus:border-primary/40 transition-colors"
              />
              <p className="text-[10px] text-dark-400">
                Keywords will be used to match the chatbot with user queries.
              </p>
            </div>
          )}

          {/* Answer */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-dark-600">
              {isEdit ? "Bot Response (Markdown Supported)" : "Answer"}
            </label>
            <div className="relative">
              <textarea
                value={form.answer}
                onChange={(e) =>
                  set("answer", e.target.value.slice(0, charLimit))
                }
                placeholder={
                  isEdit
                    ? "To reset your password, please follow these steps:\n\n1. Go to the **Login Page**\n2. Click on the 'Forgot Password?' link\n..."
                    : "Enter the chatbot's response. You can use markdown for formatting."
                }
                rows={isEdit ? 6 : 4}
                className="w-full resize-none px-3 py-2.5 text-sm bg-white border border-slate-200 rounded-xl
                  text-dark-700 placeholder:text-dark-400 focus:outline-none focus:border-primary/40
                  transition-colors leading-relaxed"
              />
              {isEdit && (
                <span className="absolute bottom-2.5 right-3 text-[10px] text-dark-400">
                  {form.answer.length} / {charLimit}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* ── Footer ── */}
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-slate-100 bg-white rounded-b-2xl">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-dark-500 hover:text-dark-700
              hover:bg-slate-100 rounded-xl transition-all duration-150"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={!form.question.trim() || !form.answer.trim() || loading}
            className="flex items-center gap-2 px-5 py-2 bg-primary text-white text-sm font-semibold
              rounded-xl hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed
              transition-all duration-150 shadow-sm"
          >
            {loading && (
              <span className="size-3.5 rounded-full border-2 border-white/40 border-t-white animate-spin" />
            )}
            {isEdit ? "Save Changes" : "+ Add Answer"}
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default AddEditAnswerModal;
