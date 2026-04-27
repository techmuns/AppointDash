import {
  BarChart3,
  BriefcaseBusiness,
  Building2,
  FileText,
  LayoutDashboard,
  LogOut,
  ScrollText,
  ShieldCheck,
  UserMinus,
  UserPlus,
  UsersRound,
} from "lucide-react";

export const navigation = [
  { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { key: "companies", label: "Companies", icon: Building2 },
  { key: "appointments", label: "Appointments", icon: UserPlus },
  { key: "terminations", label: "Terminations", icon: UserMinus },
  { key: "resignations", label: "Resignations", icon: ScrollText },
  { key: "retirements", label: "Retirements", icon: BriefcaseBusiness },
  { key: "analytics", label: "Analytics", icon: BarChart3 },
  { key: "reports", label: "Reports", icon: FileText },
];

export default function Sidebar({ activeView, onNavigate }) {
  return (
    <aside className="hidden w-72 flex-col border-r border-slate-200/70 bg-slate-900 px-5 py-6 text-white lg:flex">
      <div className="rounded-3xl bg-white/6 p-5 shadow-soft">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-slate-100 to-slate-300 text-lg font-bold text-slate-900">
            M
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">Munshot</p>
            <h2 className="mt-1 text-lg font-semibold">Leadership Management</h2>
          </div>
        </div>
        <p className="mt-4 text-sm leading-6 text-slate-300">
          Corporate visibility across KMP, board-level, CXO, and equivalent senior leadership lifecycle milestones.
        </p>
      </div>

      <nav className="mt-8 space-y-2">
        {navigation.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-medium transition ${
                activeView === item.key
                  ? "bg-white text-slate-900 shadow-soft"
                  : "text-slate-300 hover:bg-white/6 hover:text-white"
              }`}
              onClick={() => onNavigate(item.key)}
              type="button"
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="mt-auto rounded-3xl border border-white/10 bg-white/6 p-5">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-emerald-400/15 p-3 text-emerald-200">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-semibold">Policy Compliance</p>
            <p className="text-xs text-slate-400">92% lifecycle records verified this month</p>
          </div>
        </div>
        <button
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-slate-200 transition hover:bg-white/10"
          type="button"
        >
          <LogOut className="h-4 w-4" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}
