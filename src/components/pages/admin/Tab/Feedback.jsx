import React, { useState } from "react";
import { FiCornerUpLeft } from "react-icons/fi";
import Table, { AvatarCell, StatusBadge } from "../components/Table/Table";
import ModalReply from "../Components/Modal/Feedback/ModalReply";

// ── Mock Data ─────────────────────────────────────────────────────────────────
const ALL_TICKETS = [
  {
    id: 1,
    student: { name: "Alex Johnson", avatar: null },
    question: "How do I reset my portal password after hours?",
    answer:
      "I'm sorry, I don't understand that. Please wait for an admin to assist you.",
    submittedAt: "45 minutes ago",
    status: "Pending",
    date: "Oct 24, 2023",
  },
  {
    id: 2,
    student: { name: "Jordan Smith", avatar: null },
    question: "Is the campus gym open on public holidays?",
    answer: "The gym is open from 8am to 10pm every day including holidays.",
    submittedAt: "2 hours ago",
    status: "Pending",
    date: "Oct 21, 2023",
  },
  {
    id: 3,
    student: { name: "Maria Santos", avatar: null },
    question: "Where do I submit my thesis proposal?",
    answer: "Please visit the registrar office on the 2nd floor.",
    submittedAt: "1 day ago",
    status: "Resolved",
    date: "Oct 19, 2023",
  },
  {
    id: 4,
    student: { name: "Ben Carter", avatar: null },
    question: "Can I retake a failed elective subject?",
    answer:
      "Retaking subjects depends on your current standing and course load.",
    submittedAt: "2 days ago",
    status: "Resolved",
    date: "Oct 17, 2023",
  },
  {
    id: 5,
    student: { name: "Priya Nair", avatar: null },
    question: "How do I get my official transcript of records?",
    answer: "You may request your TOR at the registrar's office.",
    submittedAt: "3 days ago",
    status: "Pending",
    date: "Oct 15, 2023",
  },
  {
    id: 6,
    student: { name: "Carlos Reyes", avatar: null },
    question: "What are the requirements for shifting courses?",
    answer:
      "To shift courses, you need to submit a formal request to your dean.",
    submittedAt: "4 days ago",
    status: "Resolved",
    date: "Oct 13, 2023",
  },
];

// ── Feedback Page ─────────────────────────────────────────────────────────────
const Feedback = () => {
  const [selectedTicket, setSelectedTicket] = useState(null);

  // ── Columns config ──────────────────────────────────────────────────────────
  // NOTE for backend: replace ALL_TICKETS with API data.
  // The `render` on the actions column receives the full `row` object —
  // use `row.id` to identify which ticket to open/reply to.
  const COLUMNS = [
    {
      key: "student",
      label: "Student Name",
      width: "180px",
      render: (val) => <AvatarCell name={val.name} avatar={val.avatar} />,
    },
    {
      key: "question",
      label: "Question Asked",
      render: (val) => (
        <span className="text-xs text-dark-600 leading-relaxed line-clamp-2 max-w-[200px] block">
          {val}
        </span>
      ),
    },
    {
      key: "answer",
      label: "Chatbot Answer",
      render: (val) => (
        <span className="text-xs text-dark-400 italic leading-relaxed line-clamp-2 max-w-[180px] block">
          {val}
        </span>
      ),
    },
    {
      key: "status",
      label: "Status",
      width: "100px",
      render: (val) => <StatusBadge status={val} />,
    },
    {
      key: "date",
      label: "Date",
      width: "100px",
      render: (val) => <span className="text-xs text-dark-500">{val}</span>,
    },
    {
      key: "actions",
      label: "Actions",
      width: "70px",
      render: (_, row) => (
        <button
          onClick={() => setSelectedTicket(row)}
          className="size-7 rounded-lg flex items-center justify-center text-dark-400 hover:text-primary hover:bg-primary/5 transition-all duration-150"
          title="Respond to ticket"
        >
          <FiCornerUpLeft size={14} />
        </button>
      ),
    },
  ];

  return (
    <div className="flex flex-col h-full bg-slate-50 overflow-y-auto">
      <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-screen-xl mx-auto w-full space-y-5">
        {/* Header */}
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-dark-900 tracking-tight">
            Unsatisfied Chatbot Responses
          </h1>
          <p className="text-xs sm:text-sm text-dark-400 mt-1 max-w-xl">
            Review queries where students indicated the chatbot answer was
            unhelpful. Improve AI accuracy by addressing these gaps.
          </p>
        </div>

        {/* Table */}
        <Table
          columns={COLUMNS}
          rows={ALL_TICKETS}
          emptyMessage="No unsatisfied responses found."
        />
      </div>

      {/* Reply Modal */}
      <ModalReply
        isOpen={!!selectedTicket}
        onClose={() => setSelectedTicket(null)}
        ticket={selectedTicket}
      />
    </div>
  );
};

export default Feedback;
