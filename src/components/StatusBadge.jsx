const badgeStyles = {
  Appointed: "bg-emerald-50 text-emerald-700 ring-emerald-100",
  Active: "bg-green-50 text-green-700 ring-green-100",
  Pending: "bg-amber-50 text-amber-700 ring-amber-100",
  Completed: "bg-slate-100 text-slate-700 ring-slate-200",
  Resigned: "bg-amber-50 text-amber-700 ring-amber-100",
  Terminated: "bg-rose-50 text-rose-700 ring-rose-100",
  Retired: "bg-blue-50 text-blue-700 ring-blue-100",
  Scheduled: "bg-blue-50 text-blue-700 ring-blue-100",
  Served: "bg-slate-100 text-slate-700 ring-slate-200",
  Waived: "bg-amber-50 text-amber-700 ring-amber-100",
  Processed: "bg-slate-100 text-slate-700 ring-slate-200",
  "In Progress": "bg-blue-50 text-blue-700 ring-blue-100",
  Planned: "bg-amber-50 text-amber-700 ring-amber-100",
  Yes: "bg-rose-50 text-rose-700 ring-rose-100",
  No: "bg-emerald-50 text-emerald-700 ring-emerald-100",
};

export default function StatusBadge({ value }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${
        badgeStyles[value] ?? "bg-slate-100 text-slate-700 ring-slate-200"
      }`}
    >
      {value}
    </span>
  );
}
