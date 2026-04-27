import { ChevronDown, Search } from "lucide-react";
import { useDeferredValue, useState } from "react";

export default function CompanySearch({
  companies,
  query,
  selectedCompany,
  onQueryChange,
  onSelect,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const deferredQuery = useDeferredValue(query);

  const filteredCompanies = companies.filter((company) =>
    company.name.toLowerCase().includes(deferredQuery.trim().toLowerCase()),
  );

  return (
    <div
      className="relative"
      onBlur={() => window.setTimeout(() => setIsOpen(false), 120)}
    >
      <button
        className="flex w-full items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3 text-left shadow-sm transition hover:border-slate-300"
        onClick={() => setIsOpen((current) => !current)}
        type="button"
      >
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Selected Company</p>
          <p className="mt-1 text-sm font-semibold text-slate-900">{selectedCompany.name}</p>
        </div>
        <ChevronDown className="h-4 w-4 text-slate-400" />
      </button>

      {isOpen && (
        <div className="absolute left-0 right-0 top-[calc(100%+0.75rem)] z-30 rounded-3xl border border-slate-200 bg-white p-3 shadow-panel">
          <label className="flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-3">
            <Search className="h-4 w-4 text-slate-400" />
            <input
              autoFocus
              className="w-full bg-transparent text-sm text-slate-800 placeholder:text-slate-400"
              placeholder="Search company"
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              onFocus={() => setIsOpen(true)}
            />
          </label>

          <div className="mt-3 max-h-72 space-y-2 overflow-y-auto pr-1">
            {filteredCompanies.length ? (
              filteredCompanies.map((company) => (
                <button
                  key={company.id}
                  className={`w-full rounded-2xl px-4 py-3 text-left transition ${
                    company.id === selectedCompany.id
                      ? "bg-slate-900 text-white"
                      : "bg-slate-50 text-slate-700 hover:bg-slate-100"
                  }`}
                  onClick={() => {
                    onSelect(company.id);
                    setIsOpen(false);
                  }}
                  type="button"
                >
                  <p className="text-sm font-semibold">{company.name}</p>
                  <p className={`mt-1 text-xs ${company.id === selectedCompany.id ? "text-slate-300" : "text-slate-500"}`}>
                    {company.sector} • {company.headquarters}
                  </p>
                </button>
              ))
            ) : (
              <div className="rounded-2xl border border-dashed border-slate-200 px-4 py-6 text-center text-sm text-slate-500">
                No companies matched your search.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
