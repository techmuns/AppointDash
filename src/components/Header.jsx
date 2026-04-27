import { CalendarRange, Download, Search } from "lucide-react";
import CompanySearch from "./CompanySearch";

const rangeOptions = [
  { value: "3", label: "Last 3 months" },
  { value: "6", label: "Last 6 months" },
  { value: "12", label: "Last 12 months" },
  { value: "all", label: "All records" },
];

export default function Header({
  companies,
  companyQuery,
  onCompanyQueryChange,
  onCompanySelect,
  onExport,
  selectedCompany,
  dateRange,
  onDateRangeChange,
}) {
  return (
    <header className="mb-6 flex flex-col gap-4 rounded-3xl border border-white/70 bg-white/85 px-4 py-4 shadow-soft backdrop-blur-sm xl:flex-row xl:items-center xl:justify-between">
      <div className="grid flex-1 gap-3 md:grid-cols-[minmax(0,1.2fr)_minmax(260px,0.8fr)]">
        <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
          <Search className="h-4 w-4 text-slate-400" />
          <input
            className="w-full bg-transparent text-sm text-slate-800 placeholder:text-slate-400"
            placeholder="Search companies"
            value={companyQuery}
            onChange={(event) => onCompanyQueryChange(event.target.value)}
          />
        </label>

        <CompanySearch
          companies={companies}
          query={companyQuery}
          selectedCompany={selectedCompany}
          onQueryChange={onCompanyQueryChange}
          onSelect={onCompanySelect}
        />
      </div>

      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
          <CalendarRange className="h-4 w-4 text-slate-400" />
          <select
            className="bg-transparent font-medium text-slate-700"
            value={dateRange}
            onChange={(event) => onDateRangeChange(event.target.value)}
          >
            {rangeOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <button
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
          onClick={onExport}
          type="button"
        >
          <Download className="h-4 w-4" />
          Export
        </button>

        <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-blue to-brand-teal text-sm font-bold text-white">
            AK
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-slate-900">Aarav Khanna</p>
            <p className="text-xs text-slate-500">HR Operations Lead</p>
          </div>
        </div>
      </div>
    </header>
  );
}
