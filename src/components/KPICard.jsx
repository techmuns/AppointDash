import { ArrowUpRight } from "lucide-react";
import { formatCompactNumber } from "../utils/dashboard";

const colorStyles = {
  blue: "bg-blue-50 text-blue-700 ring-blue-100",
  emerald: "bg-emerald-50 text-emerald-700 ring-emerald-100",
  amber: "bg-amber-50 text-amber-700 ring-amber-100",
  rose: "bg-rose-50 text-rose-700 ring-rose-100",
  teal: "bg-teal-50 text-teal-700 ring-teal-100",
  slate: "bg-slate-100 text-slate-700 ring-slate-200",
};

export default function KPICard({ icon: Icon, label, value, comparison, color }) {
  const displayValue = typeof value === "number" ? formatCompactNumber(value) : value;

  return (
    <div className="subtle-panel p-5 transition hover:-translate-y-0.5 hover:shadow-panel">
      <div className="flex items-start justify-between gap-4">
        <div className={`rounded-2xl p-3 ring-1 ${colorStyles[color]}`}>
          <Icon className="h-5 w-5" />
        </div>
        <div className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-500">
          <ArrowUpRight className="h-3.5 w-3.5" />
          KPI
        </div>
      </div>
      <div className="mt-5">
        <p className="text-3xl font-semibold tracking-tight text-slate-900">{displayValue}</p>
        <p className="mt-2 text-sm font-medium text-slate-500">{label}</p>
        <p className="mt-3 text-xs font-medium text-slate-500">{comparison}</p>
      </div>
    </div>
  );
}
