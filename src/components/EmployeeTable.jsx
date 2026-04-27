import { useDeferredValue, useState } from "react";
import { ChevronLeft, ChevronRight, MoreHorizontal, Search, SlidersHorizontal } from "lucide-react";
import { formatDate, getRelevantDateField, parseDate } from "../utils/dashboard";

const columnsByType = {
  appointments: [
    { key: "employeeName", label: "Name" },
    { key: "dateOfJoining", label: "Date", date: true },
    { key: "designation", label: "Role" },
    { key: "remarks", label: "Reason" },
  ],
  terminations: [
    { key: "employeeName", label: "Name" },
    { key: "terminationDate", label: "Date", date: true },
    { key: "designation", label: "Role" },
    { key: "terminationReason", label: "Reason" },
  ],
  resignations: [
    { key: "employeeName", label: "Name" },
    { key: "resignationDate", label: "Date", date: true },
    { key: "designation", label: "Role" },
    { key: "reasonForLeaving", label: "Reason of Resignation" },
  ],
  retirements: [
    { key: "employeeName", label: "Name" },
    { key: "retirementDate", label: "Date", date: true },
    { key: "designation", label: "Role" },
    { key: "retirementType", label: "Reason" },
  ],
};

const pageSize = 5;

export default function EmployeeTable({ type, records, onViewDetails, title, subtitle }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [department, setDepartment] = useState("All");
  const [location, setLocation] = useState("All");
  const [page, setPage] = useState(1);
  const [openMenuId, setOpenMenuId] = useState(null);
  const deferredSearch = useDeferredValue(searchTerm);

  const columns = columnsByType[type];
  const relevantField = getRelevantDateField(type);
  const departments = ["All", ...new Set(records.map((record) => record.department))];
  const locations = ["All", ...new Set(records.map((record) => record.location))];

  const filteredRecords = records
    .filter((record) => {
      const query = deferredSearch.trim().toLowerCase();
      const matchesSearch =
        record.employeeName.toLowerCase().includes(query) ||
        record.designation.toLowerCase().includes(query);
      const matchesDepartment = department === "All" || record.department === department;
      const matchesLocation = location === "All" || record.location === location;

      return matchesSearch && matchesDepartment && matchesLocation;
    })
    .sort((left, right) => parseDate(left[relevantField]) - parseDate(right[relevantField]));

  const totalPages = Math.max(1, Math.ceil(filteredRecords.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const paginatedRecords = filteredRecords.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  function updateFilter(nextSetter, value) {
    nextSetter(value);
    setPage(1);
  }

  return (
    <div className="subtle-panel overflow-hidden">
      <div className="border-b border-slate-200 px-5 py-5">
        <h2 className="text-xl font-semibold text-slate-900">{title}</h2>
        <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
      </div>

      <div className="flex flex-col gap-3 border-b border-slate-200 px-5 py-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-1 flex-col gap-3 md:flex-row">
          <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 md:min-w-[280px]">
            <Search className="h-4 w-4 text-slate-400" />
            <input
              className="w-full bg-transparent text-sm text-slate-700 placeholder:text-slate-400"
              placeholder="Search by name or role"
              value={searchTerm}
              onChange={(event) => updateFilter(setSearchTerm, event.target.value)}
            />
          </label>

          <div className="flex flex-1 flex-col gap-3 sm:flex-row">
            <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
              <SlidersHorizontal className="h-4 w-4 text-slate-400" />
              <select
                className="w-full bg-transparent text-slate-700"
                value={department}
                onChange={(event) => updateFilter(setDepartment, event.target.value)}
              >
                {departments.map((option) => (
                  <option key={option} value={option}>
                    {option === "All" ? "All functions" : option}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
              <SlidersHorizontal className="h-4 w-4 text-slate-400" />
              <select
                className="w-full bg-transparent text-slate-700"
                value={location}
                onChange={(event) => updateFilter(setLocation, event.target.value)}
              >
                {locations.map((option) => (
                  <option key={option} value={option}>
                    {option === "All" ? "All locations" : option}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <div className="rounded-2xl bg-slate-100 px-4 py-3 text-sm font-medium text-slate-600">
          Sorted from oldest to newest
        </div>
      </div>

      {filteredRecords.length ? (
        <>
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="border-b border-slate-200 bg-slate-50/80">
                <tr>
                  {columns.map((column) => (
                    <th
                      key={column.key}
                      className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.18em] text-slate-500"
                    >
                      {column.label}
                    </th>
                  ))}
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {paginatedRecords.map((record) => (
                  <tr key={record.id} className="border-b border-slate-100 align-top hover:bg-slate-50/70">
                    {columns.map((column) => (
                      <td key={column.key} className="table-cell">
                        {column.date ? formatDate(record[column.key]) : record[column.key]}
                      </td>
                    ))}
                    <td className="table-cell">
                      <div className="relative">
                        <button
                          className="rounded-xl border border-slate-200 p-2 text-slate-500 transition hover:bg-slate-100"
                          onClick={() => setOpenMenuId(openMenuId === record.id ? null : record.id)}
                          type="button"
                        >
                          <MoreHorizontal className="h-4 w-4" />
                        </button>

                        {openMenuId === record.id && (
                          <div className="absolute right-0 top-[calc(100%+0.5rem)] z-20 w-36 rounded-2xl border border-slate-200 bg-white p-2 shadow-soft">
                            <button
                              className="w-full rounded-xl px-3 py-2 text-left text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                              onClick={() => {
                                onViewDetails(record, type);
                                setOpenMenuId(null);
                              }}
                              type="button"
                            >
                              View Details
                            </button>
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col gap-3 border-t border-slate-200 px-5 py-4 md:flex-row md:items-center md:justify-between">
            <p className="text-sm text-slate-500">
              Showing {(currentPage - 1) * pageSize + 1} to {Math.min(currentPage * pageSize, filteredRecords.length)} of{" "}
              {filteredRecords.length} records
            </p>

            <div className="flex items-center gap-2">
              <button
                className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition disabled:cursor-not-allowed disabled:opacity-50"
                disabled={currentPage === 1}
                onClick={() => setPage((value) => Math.max(1, value - 1))}
                type="button"
              >
                <ChevronLeft className="h-4 w-4" />
                Previous
              </button>
              <div className="rounded-2xl bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">
                Page {currentPage} of {totalPages}
              </div>
              <button
                className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition disabled:cursor-not-allowed disabled:opacity-50"
                disabled={currentPage === totalPages}
                onClick={() => setPage((value) => Math.min(totalPages, value + 1))}
                type="button"
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </>
      ) : (
        <div className="px-5 py-12 text-center">
          <div className="mx-auto max-w-md rounded-3xl border border-dashed border-slate-200 bg-slate-50 px-6 py-10">
            <h3 className="text-lg font-semibold text-slate-800">No records found</h3>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Try clearing the search or broadening the function and location filters.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
