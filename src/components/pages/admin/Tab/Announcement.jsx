import React, { useState } from "react";
import { FiEdit2, FiTrash2 } from "react-icons/fi";
import Table from "../components/Table/Table";
import EditAnnouncementModal from "../Components/Modal/Announcement/EditAnnouncementModal";
import DeleteAnnouncementModal from "../Components/Modal/Announcement/DeleteAnnouncementModal";

// =============================================================================
// ANNOUNCEMENTS PAGE — Backend Integration Notes
// =============================================================================
//
// 1. FETCHING ANNOUNCEMENTS
//    Replace MOCK_ANNOUNCEMENTS with:
//    useEffect(() => {
//      setLoading(true);
//      fetch("/api/announcements")
//        .then(r => r.json())
//        .then((data) => { setRows(data); setLoading(false); });
//    }, []);
//
// 2. ROW SHAPE (from API):
//    { id, title, message, date }
//
// 3. PUBLISH: POST /api/announcements       body: { title, message }
// 4. EDIT:    PUT  /api/announcements/:id   body: { title, message }
// 5. DELETE:  DELETE /api/announcements/:id
//
// =============================================================================

const MOCK_ANNOUNCEMENTS = [
  {
    id: 1,
    title: "v2.4 Core Update Live",
    message: "Major performance improvements.",
    date: "Oct 24, 2023",
  },
  {
    id: 2,
    title: "Weekend Maintenance",
    message: "Planned downtime for 2 hours.",
    date: "Nov 12, 2023",
  },
];

const EMPTY_FORM = { title: "", message: "" };

// ── Column definitions ────────────────────────────────────────────────────────
const buildColumns = ({ onEdit, onDelete }) => [
  {
    key: "title",
    label: "Announcement",
    render: (val, row) => (
      <div>
        <p className="text-xs font-semibold text-dark-800 leading-tight">
          {val}
        </p>
        <p className="text-[10px] text-dark-400 mt-0.5 leading-tight">
          {row.message}
        </p>
      </div>
    ),
  },
  {
    key: "date",
    label: "Date",
    width: "120px",
    render: (val) => <span className="text-xs text-dark-500">{val}</span>,
  },
  {
    key: "actions",
    label: "Actions",
    width: "80px",
    render: (_, row) => (
      <div className="flex items-center gap-1">
        <button
          onClick={() => onEdit(row)}
          className="size-7 rounded-lg flex items-center justify-center text-dark-400
            hover:text-primary hover:bg-primary/5 transition-all duration-150"
          title="Edit"
        >
          <FiEdit2 size={13} />
        </button>
        <button
          onClick={() => onDelete(row)}
          className="size-7 rounded-lg flex items-center justify-center text-dark-400
            hover:text-red-500 hover:bg-red-50 transition-all duration-150"
          title="Delete"
        >
          <FiTrash2 size={13} />
        </button>
      </div>
    ),
  },
];

// ── Announcements Page ────────────────────────────────────────────────────────
const Announcements = () => {
  const [rows, setRows] = useState(MOCK_ANNOUNCEMENTS);
  const [form, setForm] = useState(EMPTY_FORM);
  const [loading, setLoading] = useState(false);
  const [editRow, setEditRow] = useState(null);
  const [deleteRow, setDeleteRow] = useState(null);

  const set = (key, val) => setForm((f) => ({ ...f, [key]: val }));

  // ── Publish new ────────────────────────────────────────────────────────────
  const handlePublish = async () => {
    if (!form.title.trim() || !form.message.trim()) return;
    setLoading(true);
    // TODO: POST /api/announcements
    await new Promise((r) => setTimeout(r, 600));
    setRows((prev) => [
      ...prev,
      {
        id: Date.now(),
        title: form.title,
        message: form.message,
        date: new Date().toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        }),
      },
    ]);
    setLoading(false);
    setForm(EMPTY_FORM);
  };

  // ── Edit save ──────────────────────────────────────────────────────────────
  const handleEditSave = async (data) => {
    // TODO: PUT /api/announcements/:data.id
    setRows((prev) =>
      prev.map((r) =>
        r.id === data.id
          ? { ...r, title: data.title, message: data.message }
          : r,
      ),
    );
  };

  // ── Delete confirm ─────────────────────────────────────────────────────────
  const handleDeleteConfirm = async () => {
    // TODO: DELETE /api/announcements/:deleteRow.id
    setRows((prev) => prev.filter((r) => r.id !== deleteRow.id));
    setDeleteRow(null);
  };

  const COLUMNS = buildColumns({
    onEdit: (row) => setEditRow(row),
    onDelete: (row) => setDeleteRow(row),
  });

  return (
    <div className="flex flex-col h-full bg-slate-50 overflow-y-auto">
      <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-screen-xl mx-auto w-full space-y-5">
        {/* ── Compose Card ── */}
        <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden">
          <div className="px-6 pt-6 pb-2">
            <h1 className="text-xl sm:text-2xl font-bold text-dark-900 tracking-tight">
              Post New Announcement
            </h1>
            <p className="text-xs sm:text-sm text-dark-400 mt-1">
              Communicate updates, news, and maintenance alerts to all active
              users across the platform.
            </p>
          </div>

          <div className="px-6 pb-6 pt-4 space-y-4">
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
                  text-dark-700 placeholder:text-dark-400 focus:outline-none focus:border-primary/40
                  transition-colors duration-150"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-dark-600">
                Announcement Message
              </label>
              <textarea
                value={form.message}
                onChange={(e) => set("message", e.target.value)}
                placeholder="Write your detailed message here... Markdown support enabled."
                rows={5}
                className="w-full resize-none px-3 py-2.5 text-sm bg-white border border-slate-200 rounded-xl
                  text-dark-700 placeholder:text-dark-400 focus:outline-none focus:border-primary/40
                  transition-colors duration-150 leading-relaxed"
              />
            </div>

            <div className="flex justify-end">
              <button
                onClick={handlePublish}
                disabled={!form.title.trim() || !form.message.trim() || loading}
                className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white text-sm font-semibold
                  rounded-xl hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed
                  transition-all duration-150 shadow-sm"
              >
                {loading && (
                  <span className="size-3.5 rounded-full border-2 border-white/40 border-t-white animate-spin" />
                )}
                Publish Announcement
              </button>
            </div>
          </div>
        </div>

        {/* ── Table ── */}
        <Table
          columns={COLUMNS}
          rows={rows}
          emptyMessage="No announcements yet. Post one above."
        />
      </div>

      {/* ── Modals ── */}
      <EditAnnouncementModal
        isOpen={!!editRow}
        onClose={() => setEditRow(null)}
        row={editRow}
        onSave={handleEditSave}
      />

      <DeleteAnnouncementModal
        isOpen={!!deleteRow}
        onClose={() => setDeleteRow(null)}
        onConfirm={handleDeleteConfirm}
      />
    </div>
  );
};

export default Announcements;
