import React from "react";

// =============================================================================
// TABLE COMPONENT — Backend Integration Notes
// =============================================================================
//
// This is a reusable <Table /> component. The parent page (e.g. Feedback.jsx)
// is responsible for fetching and passing data. Here's how to wire it up:
//
// 1. FETCHING DATA
//    In the parent page, fetch your rows from the API and pass them as `rows`:
//
//    const [rows, setRows] = useState([]);
//    const [loading, setLoading] = useState(true);
//
//    useEffect(() => {
//      fetch("/api/tickets")
//        .then((r) => r.json())
//        .then((data) => { setRows(data); setLoading(false); });
//    }, []);
//
//    Then pass to Table: <Table columns={COLUMNS} rows={rows} loading={loading} />
//
// 2. ROW SHAPE
//    Each row object must have an `id` field for React keys.
//    All other fields should match the `key` values in your COLUMNS config.
//    Example row:
//      {
//        id: 1,
//        student: { name: "Alex Johnson", avatar: null },
//        question: "How do I reset my password?",
//        answer:   "I'm sorry, I don't understand...",
//        status:   "Pending",    // must match a key in STATUS_STYLES below
//        date:     "Oct 24, 2023",
//      }
//
// 3. ACTIONS
//    The `render` function on a column receives (cellValue, fullRow).
//    Use `fullRow.id` to call DELETE/PUT endpoints inside action buttons.
//    Example:
//      render: (_, row) => (
//        <button onClick={() => handleResolve(row.id)}>Resolve</button>
//      )
//
// 4. STATUS VALUES
//    Valid status strings: "Pending" | "Resolved" | "Rejected" | "Active" | "Inactive"
//    Add new entries to STATUS_STYLES below to support additional statuses.
//
// =============================================================================

// ── Status Badge ──────────────────────────────────────────────────────────────
const STATUS_STYLES = {
  Pending: "bg-amber-50 text-amber-600 border border-amber-200",
  Resolved: "bg-emerald-50 text-emerald-600 border border-emerald-200",
  Rejected: "bg-red-50 text-red-500 border border-red-200",
  Active: "bg-sky-50 text-sky-600 border border-sky-200",
  Inactive: "bg-slate-100 text-dark-500 border border-slate-200",
};

export const StatusBadge = ({ status }) => (
  <span
    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-semibold tracking-wide
      ${STATUS_STYLES[status] ?? "bg-slate-100 text-dark-500 border border-slate-200"}`}
  >
    {status}
  </span>
);

// ── Avatar Cell ───────────────────────────────────────────────────────────────
export const AvatarCell = ({ name, sub, avatar }) => {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  const colors = [
    "bg-sky-100 text-sky-600",
    "bg-violet-100 text-violet-600",
    "bg-emerald-100 text-emerald-600",
    "bg-amber-100 text-amber-600",
    "bg-rose-100 text-rose-500",
  ];
  const color = colors[name.charCodeAt(0) % colors.length];

  return (
    <div className="flex items-center gap-2.5">
      <div
        className={`size-8 rounded-full shrink-0 flex items-center justify-center text-[11px] font-bold overflow-hidden ${color}`}
      >
        {avatar ? (
          <img src={avatar} alt={name} className="size-full object-cover" />
        ) : (
          initials
        )}
      </div>
      <div className="min-w-0">
        <p className="text-xs font-semibold text-dark-800 leading-tight truncate">
          {name}
        </p>
        {sub && (
          <p className="text-[10px] text-dark-400 truncate mt-0.5">{sub}</p>
        )}
      </div>
    </div>
  );
};

// ── Main Table ────────────────────────────────────────────────────────────────
/**
 * Props:
 *  columns:      { key, label, width?, render?(cellValue, row) }[]
 *  rows:         object[]   — fetched from API by the parent page
 *  loading?:     boolean    — shows a skeleton/spinner while fetching
 *  emptyMessage? string     — shown when rows is empty
 */
const Table = ({
  columns = [],
  rows = [],
  loading = false,
  emptyMessage = "No data found.",
}) => {
  return (
    <div className="flex flex-col bg-white border border-slate-100 rounded-2xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          {/* Head */}
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/60">
              {columns.map((col) => (
                <th
                  key={col.key}
                  style={col.width ? { width: col.width } : undefined}
                  className="px-4 py-3 text-[10px] font-bold uppercase tracking-widest text-dark-400 whitespace-nowrap"
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>

          {/* Body */}
          <tbody>
            {/* Loading skeleton — shown while API call is in progress */}
            {loading &&
              Array.from({ length: 4 }).map((_, i) => (
                <tr
                  key={`skel-${i}`}
                  className="border-b border-slate-50 last:border-0"
                >
                  {columns.map((col) => (
                    <td key={col.key} className="px-4 py-3.5">
                      <div className="h-3 rounded-full bg-slate-100 animate-pulse w-3/4" />
                    </td>
                  ))}
                </tr>
              ))}

            {/* Empty state — shown when API returns an empty array */}
            {!loading && rows.length === 0 && (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-4 py-12 text-center text-sm text-dark-400"
                >
                  {emptyMessage}
                </td>
              </tr>
            )}

            {/* Data rows — map over rows returned from the API */}
            {!loading &&
              rows.map((row, i) => (
                <tr
                  key={row.id ?? i}
                  className="border-b border-slate-50 last:border-0 hover:bg-slate-50/60 transition-colors duration-100"
                >
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className="px-4 py-3 text-sm text-dark-600 align-middle"
                    >
                      {col.render
                        ? col.render(row[col.key], row)
                        : (row[col.key] ?? "—")}
                    </td>
                  ))}
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Table;
