export const columnTable = [
  {
    class: "min-w-[4rem] w-[5rem]",
    name: "Announcement",
  },
  {
    class: "min-w-[3rem] w-[3rem]",
    name: "Date",
  },
  {
    class: "min-w-[5rem] w-[5rem]",
    name: "Actions",
  },
];

export const MOCK_ROLES = [
  {
    id: 1,
    name: "Admin",
    description:
      "Full access to all system features, security settings, and financial logs.",
    userCount: 2,
  },
  {
    id: 2,
    name: "Student",
    description: "Access to the student chat interface and learning materials.",
    userCount: 18,
  },
  {
    id: 3,
    name: "Support",
    description: "Manage tickets and view user profiles to assist with issues.",
    userCount: 0,
  },
];

// ── Role Row ──────────────────────────────────────────────────────────────────
export const RoleRow = ({ role, onEdit, onDelete }) => {
  const isProtected = role.userCount > 0;

  return (
    <div className="flex items-start justify-between gap-4 px-4 py-4 border-b border-slate-50 last:border-0 hover:bg-slate-50/60 transition-colors duration-100 group">
      <div className="flex items-start gap-3 min-w-0">
        {/* Icon */}
        <div className="size-8 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
          <FiShield size={14} className="text-primary" />
        </div>
        {/* Text */}
        <div className="min-w-0">
          <p className="text-xs font-bold text-dark-800 leading-tight">
            {role.name}
          </p>
          <p className="text-[11px] text-dark-400 mt-0.5 leading-relaxed">
            {role.description}
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1 shrink-0 mt-0.5">
        <button
          onClick={() => onEdit(role)}
          className="size-7 rounded-lg flex items-center justify-center text-dark-400
            hover:text-primary hover:bg-primary/5 transition-all duration-150"
          title="Edit role"
        >
          <FiEdit2 size={13} />
        </button>
        <button
          onClick={() => !isProtected && onDelete(role)}
          disabled={isProtected}
          className={`size-7 rounded-lg flex items-center justify-center transition-all duration-150
            ${
              isProtected
                ? "text-dark-200 cursor-not-allowed"
                : "text-dark-400 hover:text-red-500 hover:bg-red-50"
            }`}
          title={
            isProtected ? "Cannot delete — users are assigned" : "Delete role"
          }
        >
          <FiTrash2 size={13} />
        </button>
      </div>
    </div>
  );
};
