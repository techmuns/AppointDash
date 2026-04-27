import { startTransition, useState } from "react";
import {
  ArrowDownUp,
  BriefcaseBusiness,
  Building2,
  DoorClosed,
  FileSpreadsheet,
  LineChart,
  TrendingDown,
  UserPlus,
  Users,
  UserX,
} from "lucide-react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import KPICard from "./components/KPICard";
import AnalyticsChart from "./components/AnalyticsChart";
import AnalysisCard from "./components/AnalysisCard";
import EmployeeTable from "./components/EmployeeTable";
import EmployeeDetailDrawer from "./components/EmployeeDetailDrawer";
import { companies, companyData } from "./data/mockData";
import {
  buildDashboardSnapshot,
  createExportPayload,
  formatCompactNumber,
  formatDate,
} from "./utils/dashboard";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart as RechartsLineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const kpiIcons = {
  totalEmployees: Users,
  appointments: UserPlus,
  resignations: TrendingDown,
  terminations: UserX,
  retirements: BriefcaseBusiness,
  netHeadcountChange: ArrowDownUp,
  attritionRate: LineChart,
  upcomingRetirements: DoorClosed,
};

const statusPieColors = ["#2a7be4", "#27916f", "#cc8a2c", "#c55b71", "#0f8b8d"];

const recordViews = {
  appointments: {
    title: "Appointments",
    subtitle: "Appointment records with name, joining date, role, and appointment context.",
  },
  terminations: {
    title: "Terminations",
    subtitle: "Termination records with effective date, role, and separation reason.",
  },
  resignations: {
    title: "Resignations",
    subtitle: "Resignation records with date, role, and reason of resignation.",
  },
  retirements: {
    title: "Retirements",
    subtitle: "Retirement records with retirement date, role, and retirement reason.",
  },
};

export default function App() {
  const [selectedCompanyId, setSelectedCompanyId] = useState(companies[0].id);
  const [companyQuery, setCompanyQuery] = useState("");
  const [dateRange, setDateRange] = useState("12");
  const [activeView, setActiveView] = useState("dashboard");
  const [drawerState, setDrawerState] = useState({ isOpen: false, record: null, type: "appointments" });

  const selectedCompany = companyData[selectedCompanyId];
  const snapshot = buildDashboardSnapshot(selectedCompany, dateRange);

  function handleCompanySelect(companyId) {
    startTransition(() => {
      setSelectedCompanyId(companyId);
      setDrawerState({ isOpen: false, record: null, type: "appointments" });
      setCompanyQuery("");
    });
  }

  function handleRangeChange(nextRange) {
    startTransition(() => {
      setDateRange(nextRange);
      setDrawerState({ isOpen: false, record: null, type: "appointments" });
    });
  }

  function handleExport(reportName = "leadership-report") {
    const payload = createExportPayload(selectedCompany, snapshot, dateRange);
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${selectedCompany.name.toLowerCase().replaceAll(" ", "-")}-${reportName}.json`;
    anchor.click();
    URL.revokeObjectURL(url);
  }

  function openEmployeeDetail(record, type) {
    setDrawerState({ isOpen: true, record, type });
  }

  function handleNavigate(view) {
    setActiveView(view);
    setDrawerState({ isOpen: false, record: null, type: view in recordViews ? view : "appointments" });
  }

  function renderOverviewHero() {
    return (
      <section className="panel mb-6 overflow-hidden px-6 py-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-3">
            <span className="inline-flex rounded-full bg-brand-navy/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-brand-navy">
              Workforce Management Dashboard
            </span>
            <div>
              <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
                {selectedCompany.name}
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
                Leadership lifecycle tracking for key managerial personnel, board-level executives, CXOs,
                company secretaries, compliance heads, CFOs, CEOs, MDs, WTDs, and equivalent senior management.
              </p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Sector</p>
              <p className="mt-2 text-sm font-semibold text-slate-900">{selectedCompany.sector}</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Head Office</p>
              <p className="mt-2 text-sm font-semibold text-slate-900">{selectedCompany.headquarters}</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Active Leadership</p>
              <p className="mt-2 text-sm font-semibold text-slate-900">
                {formatCompactNumber(selectedCompany.activeEmployees)}
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  function renderKpis() {
    return (
      <section className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4 2xl:grid-cols-8">
        {snapshot.kpis.map((kpi) => {
          const Icon = kpiIcons[kpi.key];
          return (
            <KPICard
              key={kpi.key}
              icon={Icon}
              label={kpi.label}
              value={kpi.value}
              comparison={kpi.comparison}
              color={kpi.color}
            />
          );
        })}
      </section>
    );
  }

  function renderAnalyticsSection() {
    return (
      <section className="grid gap-6 xl:grid-cols-12">
        <AnalyticsChart
          className="xl:col-span-7"
          title="Monthly Leadership Movement"
          subtitle="Appointments versus exits across the selected reporting window"
        >
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={snapshot.monthlyMovement}>
              <defs>
                <linearGradient id="appointmentsFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2f6fec" stopOpacity={0.28} />
                  <stop offset="95%" stopColor="#2f6fec" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="exitsFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#c5882f" stopOpacity={0.24} />
                  <stop offset="95%" stopColor="#c5882f" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="#e5ebf3" vertical={false} />
              <XAxis dataKey="month" tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ borderRadius: 18, borderColor: "#e5ebf3" }} formatter={(value) => [value, "Count"]} />
              <Legend />
              <Area type="monotone" dataKey="appointments" stroke="#2f6fec" fill="url(#appointmentsFill)" strokeWidth={3} name="Appointments" />
              <Area type="monotone" dataKey="exits" stroke="#c5882f" fill="url(#exitsFill)" strokeWidth={3} name="Exits" />
            </AreaChart>
          </ResponsiveContainer>
        </AnalyticsChart>

        <AnalyticsChart
          className="xl:col-span-5"
          title="Leadership Status Distribution"
          subtitle="Current senior leadership view with movement statuses"
        >
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={snapshot.statusDistribution} dataKey="value" nameKey="name" innerRadius={68} outerRadius={104} paddingAngle={3}>
                {snapshot.statusDistribution.map((entry, index) => (
                  <Cell key={entry.name} fill={statusPieColors[index % statusPieColors.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 18, borderColor: "#e5ebf3" }} formatter={(value) => [formatCompactNumber(value), "Leaders"]} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </AnalyticsChart>

        <AnalyticsChart
          className="xl:col-span-7"
          title="Function-wise Leadership Movement"
          subtitle="Appointments and exits by leadership function"
        >
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={snapshot.departmentMovement}>
              <CartesianGrid stroke="#e5ebf3" vertical={false} />
              <XAxis dataKey="department" tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ borderRadius: 18, borderColor: "#e5ebf3" }} />
              <Legend />
              <Bar dataKey="appointments" fill="#1f8f6a" radius={[8, 8, 0, 0]} />
              <Bar dataKey="exits" fill="#c85973" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </AnalyticsChart>

        <div className="grid gap-6 xl:col-span-5">
          <AnalyticsChart
            title="Attrition Trend"
            subtitle="Monthly exit rate as a share of average headcount"
          >
            <ResponsiveContainer width="100%" height={200}>
              <RechartsLineChart data={snapshot.monthlyMovement}>
                <CartesianGrid stroke="#e5ebf3" vertical={false} />
                <XAxis dataKey="month" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} unit="%" />
                <Tooltip contentStyle={{ borderRadius: 18, borderColor: "#e5ebf3" }} formatter={(value) => [`${value}%`, "Attrition"]} />
                <Line type="monotone" dataKey="attritionRate" stroke="#0f8b8d" strokeWidth={3} dot={{ r: 4, fill: "#0f8b8d" }} />
              </RechartsLineChart>
            </ResponsiveContainer>
          </AnalyticsChart>

          <div className="subtle-panel p-5">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-slate-900">Analysis</h3>
                <p className="mt-1 text-sm text-slate-500">
                  Quick leadership observations for the selected company
                </p>
              </div>
              <div className="rounded-2xl bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-600">
                Updated with current filters
              </div>
            </div>

            <div className="mt-5 space-y-3">
              {snapshot.insights.map((insight) => (
                <div
                  key={insight}
                  className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-6 text-slate-700"
                >
                  {insight}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  function renderAnalysisCards() {
    return (
      <section className="mb-6">
        <div className="mb-4 flex flex-col gap-2">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
            Company Leadership Analysis
          </h2>
          <p className="text-sm text-slate-600">
            Focus areas based on senior leadership movement, attrition, succession, and retirement planning.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {snapshot.analysisCards.map((card) => (
            <AnalysisCard
              key={card.title}
              title={card.title}
              value={card.value}
              description={card.description}
              tone={card.tone}
            />
          ))}
        </div>
      </section>
    );
  }

  function renderDashboardView() {
    const quickCards = [
      { key: "appointments", label: "Appointments", count: snapshot.filteredRecords.appointments.length, color: "emerald" },
      { key: "terminations", label: "Terminations", count: snapshot.filteredRecords.terminations.length, color: "rose" },
      { key: "resignations", label: "Resignations", count: snapshot.filteredRecords.resignations.length, color: "amber" },
      { key: "retirements", label: "Retirements", count: snapshot.filteredRecords.retirements.length, color: "blue" },
    ];

    return (
      <>
        {renderOverviewHero()}
        {renderKpis()}
        <section className="mb-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {quickCards.map((item) => (
            <button
              key={item.key}
              className="subtle-panel p-5 text-left transition hover:-translate-y-0.5 hover:shadow-panel"
              onClick={() => handleNavigate(item.key)}
              type="button"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">{item.label}</p>
              <p className="mt-3 text-3xl font-semibold text-slate-900">{item.count}</p>
              <p className="mt-2 text-sm text-slate-500">Open {item.label.toLowerCase()} records</p>
            </button>
          ))}
        </section>
        {renderAnalysisCards()}
      </>
    );
  }

  function renderCompaniesView() {
    return (
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {companies.map((company) => (
          <button
            key={company.id}
            className={`subtle-panel p-5 text-left transition hover:-translate-y-0.5 hover:shadow-panel ${
              selectedCompany.id === company.id ? "ring-2 ring-brand-blue/20" : ""
            }`}
            onClick={() => handleCompanySelect(company.id)}
            type="button"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">{company.name}</h2>
                <p className="mt-1 text-sm text-slate-500">{company.sector}</p>
              </div>
              <div className="rounded-2xl bg-slate-100 p-3 text-slate-600">
                <Building2 className="h-5 w-5" />
              </div>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-slate-50 px-4 py-3">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Head Office</p>
                <p className="mt-2 text-sm font-semibold text-slate-900">{company.headquarters}</p>
              </div>
              <div className="rounded-2xl bg-slate-50 px-4 py-3">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Active Leadership</p>
                <p className="mt-2 text-sm font-semibold text-slate-900">{company.activeEmployees}</p>
              </div>
            </div>
          </button>
        ))}
      </section>
    );
  }

  function renderRecordView(type) {
    const config = recordViews[type];
    return (
      <EmployeeTable
        type={type}
        records={snapshot.filteredRecords[type]}
        onViewDetails={openEmployeeDetail}
        title={config.title}
        subtitle={config.subtitle}
      />
    );
  }

  function renderReportsView() {
    const reports = [
      {
        title: "Leadership Movement Report",
        description: "Summary of appointments, resignations, terminations, and retirements for the selected period.",
        action: () => handleExport("movement-report"),
      },
      {
        title: "Retirement Readiness Report",
        description: "Highlights upcoming retirements and succession pressure areas.",
        action: () => handleExport("retirement-report"),
      },
      {
        title: "Company Snapshot Report",
        description: "Exports a compact company-level dashboard snapshot with KPI and analysis data.",
        action: () => handleExport("company-snapshot"),
      },
    ];

    return (
      <div className="space-y-6">
        <section className="subtle-panel p-5">
          <h2 className="text-xl font-semibold text-slate-900">Reports</h2>
          <p className="mt-1 text-sm text-slate-500">
            Generate ready-to-share reports for the selected company and reporting window.
          </p>

          <div className="mt-5 grid gap-4 xl:grid-cols-3">
            {reports.map((report) => (
              <div key={report.title} className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">{report.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{report.description}</p>
                  </div>
                  <div className="rounded-2xl bg-white p-3 text-slate-600">
                    <FileSpreadsheet className="h-5 w-5" />
                  </div>
                </div>
                <button
                  className="mt-5 inline-flex items-center rounded-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                  onClick={report.action}
                  type="button"
                >
                  Export Report
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="subtle-panel overflow-hidden">
          <div className="border-b border-slate-200 px-5 py-5">
            <h3 className="text-lg font-semibold text-slate-900">Report Summary</h3>
            <p className="mt-1 text-sm text-slate-500">
              Latest snapshot prepared for {selectedCompany.name}.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="border-b border-slate-200 bg-slate-50/80">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Metric</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Value</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Updated</th>
                </tr>
              </thead>
              <tbody>
                {snapshot.kpis.slice(0, 6).map((kpi) => (
                  <tr key={kpi.key} className="border-b border-slate-100">
                    <td className="table-cell">{kpi.label}</td>
                    <td className="table-cell">{kpi.value}</td>
                    <td className="table-cell">{formatDate("2026-04-27")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    );
  }

  function renderContent() {
    if (activeView === "dashboard") {
      return renderDashboardView();
    }

    if (activeView === "companies") {
      return renderCompaniesView();
    }

    if (activeView === "analytics") {
      return (
        <>
          {renderAnalyticsSection()}
          <div className="mt-6">{renderAnalysisCards()}</div>
        </>
      );
    }

    if (activeView === "reports") {
      return renderReportsView();
    }

    return renderRecordView(activeView);
  }

  return (
    <div className="min-h-screen bg-hero text-slate-900">
      <div className="flex min-h-screen">
        <Sidebar activeView={activeView} onNavigate={handleNavigate} />
        <main className="min-w-0 flex-1 px-4 py-4 md:px-6 lg:px-8">
          <Header
            companies={companies}
            companyQuery={companyQuery}
            onCompanyQueryChange={setCompanyQuery}
            onCompanySelect={handleCompanySelect}
            onExport={() => handleExport("leadership-report")}
            selectedCompany={selectedCompany}
            dateRange={dateRange}
            onDateRangeChange={handleRangeChange}
          />

          {renderContent()}
        </main>
      </div>

      <EmployeeDetailDrawer
        isOpen={drawerState.isOpen}
        record={drawerState.record}
        type={drawerState.type}
        onClose={() => setDrawerState({ isOpen: false, record: null, type: drawerState.type })}
      />
    </div>
  );
}
