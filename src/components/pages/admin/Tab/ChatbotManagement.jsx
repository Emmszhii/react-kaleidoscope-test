import React, { useState } from "react";
import {
  FiPlus,
  FiSearch,
  FiEdit2,
  FiTrash2,
  FiChevronDown,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";
import Table from "../components/Table/Table";
import AddEditAnswerModal from "../Components/Modal/ChatbotManagement/Addeditanswermodal";
import DeleteAnswerModal from "../Components/Modal/ChatbotManagement/Deleteanswermodal";

// =============================================================================
// CHATBOT MANAGEMENT — Backend Integration Notes
// =============================================================================
//
// 1. FETCHING DATA
//    Replace MOCK_DATA with an API call:
//    useEffect(() => {
//      setLoading(true);
//      fetch(`/api/chatbot/keywords?page=${page}&category=${category}&search=${search}`)
//        .then(r => r.json())
//        .then(({ data, total }) => { setRows(data); setTotal(total); setLoading(false); });
//    }, [page, category, search]);
//
// 2. ROW SHAPE (from API):
//    {
//      id:          number,
//      question:    string,
//      keywords:    string[],   // shown as chips e.g. ["RESET", "PASSWORD"]
//      answer:      string,
//      category:    "Public" | "General" | "Private" | "Internal",
//      dateCreated: string,     // e.g. "Oct 24, 2023"
//    }
//
// 3. ADD / EDIT
//    Wire "+ Add new answer" and the edit (pencil) button to open an
//    AddEditAnswerModal. Pass `null` for new, or the full row for edit.
//
// 4. DELETE
//    The trash button should call DELETE /api/chatbot/keywords/:id
//    then refresh the list.
//
// 5. SEARCH & FILTER
//    Debounce the search input (~300ms) before firing the API call.
//    The category dropdown value maps directly to a query param.
//
// =============================================================================

const CATEGORIES = [
  "All Categories",
  "Public",
  "General",
  "Private",
  "Internal",
];

const MOCK_DATA = [
  {
    id: 1,
    question: "How do I reset my password?",
    keywords: ["RESET", "PASSWORD", "FORGOT"],
    answer: "You can reset your password...",
    category: "Public",
    dateCreated: "Oct 24, 2023",
  },
  {
    id: 2,
    question: "What are the pricing tiers?",
    keywords: ["PRICE", "PLAN", "COST"],
    answer: "We offer Free, Pro, and...",
    category: "General",
    dateCreated: "Nov 12, 2023",
  },
  {
    id: 3,
    question: "API Documentation access",
    keywords: ["API", "DEV", "DOCS"],
    answer: "Documentation for the...",
    category: "Public",
    dateCreated: "Dec 05, 2023",
  },
  {
    id: 4,
    question: "How to cancel subscription?",
    keywords: ["CANCEL", "REFUND", "STOP"],
    answer: "Go to Settings > Billing and...",
    category: "General",
    dateCreated: "Jan 14, 2024",
  },
  {
    id: 5,
    question: "How do I change my email?",
    keywords: ["EMAIL", "ACCOUNT", "UPDATE"],
    answer: "Visit your account settings...",
    category: "General",
    dateCreated: "Jan 20, 2024",
  },
  {
    id: 6,
    question: "Where can I find my invoices?",
    keywords: ["INVOICE", "BILLING", "RECEIPT"],
    answer: "Invoices are available under...",
    category: "Public",
    dateCreated: "Feb 01, 2024",
  },
  {
    id: 7,
    question: "How do I add a team member?",
    keywords: ["TEAM", "INVITE", "MEMBER"],
    answer: "Go to Settings > Team and...",
    category: "Internal",
    dateCreated: "Feb 10, 2024",
  },
  {
    id: 8,
    question: "What is the data retention policy?",
    keywords: ["DATA", "RETENTION", "POLICY"],
    answer: "We retain data for up to 12...",
    category: "Private",
    dateCreated: "Feb 18, 2024",
  },
];

const ITEMS_PER_PAGE = 4;

// ── Category Badge ────────────────────────────────────────────────────────────
const CATEGORY_STYLES = {
  Public: "bg-emerald-50 text-emerald-600 border border-emerald-200",
  General: "bg-sky-50 text-sky-600 border border-sky-200",
  Private: "bg-violet-50 text-violet-600 border border-violet-200",
  Internal: "bg-amber-50 text-amber-600 border border-amber-200",
};

const CategoryBadge = ({ category }) => (
  <span
    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-semibold
    ${CATEGORY_STYLES[category] ?? "bg-slate-100 text-dark-500 border border-slate-200"}`}
  >
    {category}
  </span>
);

// ── Keyword Chips ─────────────────────────────────────────────────────────────
const KeywordChips = ({ keywords = [] }) => (
  <div className="flex flex-wrap gap-1">
    {keywords.map((kw) => (
      <span
        key={kw}
        className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-slate-100 text-dark-500 tracking-wide"
      >
        {kw}
      </span>
    ))}
  </div>
);

// ── Pagination ────────────────────────────────────────────────────────────────
const Pagination = ({ current, total, onPageChange }) => {
  const pages = Array.from({ length: Math.min(total, 5) }, (_, i) => i + 1);
  return (
    <div className="flex items-center gap-1">
      <button
        onClick={() => onPageChange(Math.max(1, current - 1))}
        disabled={current === 1}
        className="px-2.5 py-1.5 text-xs font-medium rounded-lg text-dark-500 hover:bg-slate-100
          disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex items-center gap-1"
      >
        <FiChevronLeft size={12} /> Previous
      </button>
      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onPageChange(p)}
          className={`size-7 rounded-lg text-xs font-semibold transition-all duration-150
            ${current === p ? "bg-primary text-white shadow-sm" : "text-dark-500 hover:bg-slate-100"}`}
        >
          {p}
        </button>
      ))}
      <button
        onClick={() => onPageChange(Math.min(total, current + 1))}
        disabled={current === total}
        className="px-2.5 py-1.5 text-xs font-medium rounded-lg text-dark-500 hover:bg-slate-100
          disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex items-center gap-1"
      >
        Next <FiChevronRight size={12} />
      </button>
    </div>
  );
};

// ── Column definitions ────────────────────────────────────────────────────────
const buildColumns = ({ onEdit, onDelete }) => [
  {
    key: "question",
    label: "Question",
    render: (val) => (
      <p className="text-xs font-semibold text-dark-700 leading-snug max-w-[180px]">
        {val}
      </p>
    ),
  },
  {
    key: "keywords",
    label: "Keywords",
    render: (val) => <KeywordChips keywords={val} />,
  },
  {
    key: "answer",
    label: "Answer",
    render: (val) => (
      <p className="text-xs text-dark-500 line-clamp-2 leading-relaxed max-w-[200px]">
        {val}
      </p>
    ),
  },
  {
    key: "category",
    label: "Category",
    render: (val) => <CategoryBadge category={val} />,
  },
  {
    key: "dateCreated",
    label: "Date Created",
    render: (val) => (
      <span className="text-xs text-dark-500 whitespace-nowrap">{val}</span>
    ),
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
          onClick={() => onDelete(row.id)}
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

// ── ChatbotManagement Page ────────────────────────────────────────────────────
const ChatbotManagement = () => {
  const [search, setSearch] = useState("");
  const [editRow, setEditRow] = useState(null);
  const [addOpen, setAddOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [category, setCategory] = useState("All Categories");
  const [page, setPage] = useState(1);
  const [categoryOpen, setCategoryOpen] = useState(false);

  // TODO: replace with real API fetch + loading state
  const filtered = MOCK_DATA.filter((row) => {
    const q = search.toLowerCase();
    const matchesSearch =
      !q ||
      row.question.toLowerCase().includes(q) ||
      row.keywords.some((k) => k.toLowerCase().includes(q)) ||
      row.answer.toLowerCase().includes(q);
    const matchesCategory =
      category === "All Categories" || row.category === category;
    return matchesSearch && matchesCategory;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const rows = filtered.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE,
  );

  const handleSearch = (val) => {
    setSearch(val);
    setPage(1);
  };
  const handleCategory = (cat) => {
    setCategory(cat);
    setCategoryOpen(false);
    setPage(1);
  };
  const handleEdit = (row) => setEditRow(row);
  const handleDelete = (id) => setDeleteTarget(id);

  const COLUMNS = buildColumns({ onEdit: handleEdit, onDelete: handleDelete });

  return (
    <div className="flex flex-col h-full bg-slate-50 overflow-y-auto">
      <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-screen-xl mx-auto w-full space-y-5">
        {/* ── Header ── */}
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-dark-900 tracking-tight">
              Chatbot Management
            </h1>
            <p className="text-xs sm:text-sm text-dark-400 mt-1">
              Manage trained keywords and automated responses for your AI
              assistant.
            </p>
          </div>
          <button
            onClick={() => setAddOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-primary text-white text-sm font-semibold
              rounded-xl hover:bg-primary/90 transition-all duration-150 shadow-sm shrink-0"
          >
            <FiPlus size={15} />
            Add new answer
          </button>
        </div>

        {/* ── Search + Filter ── */}
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 min-w-[200px]">
            <FiSearch
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-dark-400 pointer-events-none"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="Search keywords, questions or answers..."
              className="w-full pl-9 pr-4 py-2.5 text-sm bg-white border border-slate-200 rounded-xl
                text-dark-700 placeholder:text-dark-400 focus:outline-none focus:border-primary/40
                transition-colors duration-150"
            />
          </div>

          <div className="relative">
            <button
              onClick={() => setCategoryOpen((v) => !v)}
              className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl
                text-sm text-dark-600 font-medium hover:border-slate-300 transition-colors min-w-[160px] justify-between"
            >
              {category}
              <FiChevronDown
                size={13}
                className={`text-dark-400 transition-transform ${categoryOpen ? "rotate-180" : ""}`}
              />
            </button>
            {categoryOpen && (
              <div
                className="absolute right-0 top-full mt-1.5 w-48 bg-white border border-slate-100
                rounded-xl shadow-lg z-20 overflow-hidden py-1"
              >
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => handleCategory(cat)}
                    className={`w-full text-left px-4 py-2 text-sm transition-colors
                      ${category === cat ? "bg-primary/5 text-primary font-semibold" : "text-dark-600 hover:bg-slate-50"}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* ── Table (reusable) ── */}
        <div className="flex flex-col bg-white border border-slate-100 rounded-2xl overflow-hidden">
          <Table
            columns={COLUMNS}
            rows={rows}
            emptyMessage="No keywords found."
          />
        </div>
      </div>

      {/* ── Modals ── */}
      <AddEditAnswerModal
        isOpen={addOpen || !!editRow}
        onClose={() => {
          setAddOpen(false);
          setEditRow(null);
        }}
        row={editRow}
        onSave={async (data) => {
          // TODO: POST /api/chatbot/keywords (add) or PUT /api/chatbot/keywords/:id (edit)
          console.log("Save payload:", data);
        }}
      />

      <DeleteAnswerModal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={async () => {
          // TODO: DELETE /api/chatbot/keywords/${deleteTarget}, then refresh list
          console.log("Delete id:", deleteTarget);
          setDeleteTarget(null);
        }}
      />
    </div>
  );
};

export default ChatbotManagement;
