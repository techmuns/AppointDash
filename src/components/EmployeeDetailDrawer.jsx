import { CalendarDays, MapPin, UserRound, X } from "lucide-react";
import StatusBadge from "./StatusBadge";
import { buildEmployeeTimeline, formatDate, getInitials } from "../utils/dashboard";

const fieldGroups = {
  appointments: [
    ["Function", "department"],
    ["Role Category", "roleCategory"],
    ["Designation", "designation"],
    ["Joining Date", "dateOfJoining"],
    ["Appointment Type", "employmentType"],
    ["Appointing Authority", "reportingManager"],
    ["Location", "location"],
  ],
  terminations: [
    ["Function", "department"],
    ["Role Category", "roleCategory"],
    ["Designation", "designation"],
    ["Joining Date", "dateOfJoining"],
    ["Termination Date", "terminationDate"],
    ["Approved By", "approvedBy"],
    ["Settlement", "finalSettlementStatus"],
  ],
  resignations: [
    ["Function", "department"],
    ["Role Category", "roleCategory"],
    ["Designation", "designation"],
    ["Joining Date", "dateOfJoining"],
    ["Resignation Date", "resignationDate"],
    ["Manager", "reportingManager"],
    ["Location", "location"],
  ],
  retirements: [
    ["Function", "department"],
    ["Role Category", "roleCategory"],
    ["Designation", "designation"],
    ["Joining Date", "dateOfJoining"],
    ["Retirement Date", "retirementDate"],
    ["Benefits Status", "benefitsStatus"],
    ["Knowledge Transfer", "knowledgeTransferStatus"],
  ],
};

export default function EmployeeDetailDrawer({ isOpen, record, type, onClose }) {
  if (!isOpen || !record) {
    return null;
  }

  const timeline = buildEmployeeTimeline(record, type);
  const fields = fieldGroups[type];
  const lifecycleDate =
    type === "appointments"
      ? record.dateOfJoining
      : type === "terminations"
        ? record.terminationDate
        : type === "resignations"
          ? record.resignationDate
          : record.retirementDate;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/35 backdrop-blur-sm">
      <button
        aria-label="Close leadership drawer"
        className="h-full flex-1 cursor-default"
        onClick={onClose}
        type="button"
      />
      <aside className="h-full w-full max-w-xl overflow-y-auto bg-white p-6 shadow-panel">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-brand-blue to-brand-teal text-lg font-bold text-white">
              {getInitials(record.employeeName)}
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">Leadership Details</p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">{record.employeeName}</h3>
              <div className="mt-3 flex items-center gap-3">
                <StatusBadge value={record.status ?? record.finalSettlementStatus ?? "Active"} />
                <span className="text-sm text-slate-500">{record.employeeId}</span>
              </div>
            </div>
          </div>

          <button
            className="rounded-2xl border border-slate-200 p-3 text-slate-500 transition hover:bg-slate-100"
            onClick={onClose}
            type="button"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl bg-slate-50 p-4">
            <UserRound className="h-5 w-5 text-brand-blue" />
            <p className="mt-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Lifecycle Status</p>
            <p className="mt-2 text-sm font-semibold text-slate-900">{record.status}</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4">
            <CalendarDays className="h-5 w-5 text-brand-teal" />
            <p className="mt-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Relevant Date</p>
            <p className="mt-2 text-sm font-semibold text-slate-900">{formatDate(lifecycleDate)}</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4">
            <MapPin className="h-5 w-5 text-brand-amber" />
            <p className="mt-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Location</p>
            <p className="mt-2 text-sm font-semibold text-slate-900">{record.location}</p>
          </div>
        </div>

        <div className="mt-6 rounded-3xl border border-slate-200 p-5">
          <h4 className="text-lg font-semibold text-slate-900">Executive Information</h4>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {fields.map(([label, key]) => (
              <div key={key} className="rounded-2xl bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">{label}</p>
                <div className="mt-2 text-sm font-semibold text-slate-900">
                  {key.toLowerCase().includes("date") ? formatDate(record[key]) : record[key]}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 rounded-3xl border border-slate-200 p-5">
          <h4 className="text-lg font-semibold text-slate-900">Notes & Remarks</h4>
          <p className="mt-3 text-sm leading-7 text-slate-600">{record.remarks}</p>
        </div>

        <div className="mt-6 rounded-3xl border border-slate-200 p-5">
          <h4 className="text-lg font-semibold text-slate-900">Leadership Timeline</h4>
          <div className="mt-5 space-y-5">
            {timeline.map((event, index) => (
              <div key={`${event.label}-${event.date}`} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="h-3 w-3 rounded-full bg-brand-blue" />
                  {index < timeline.length - 1 && <div className="mt-2 h-full w-px bg-slate-200" />}
                </div>
                <div className="pb-2">
                  <p className="text-sm font-semibold text-slate-900">{event.label}</p>
                  <p className="mt-1 text-sm text-slate-500">{formatDate(event.date)}</p>
                  <p className="mt-1 text-sm leading-6 text-slate-600">{event.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}
