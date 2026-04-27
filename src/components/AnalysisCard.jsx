const toneStyles = {
  emerald: "from-emerald-50 to-white text-emerald-800",
  amber: "from-amber-50 to-white text-amber-800",
  blue: "from-blue-50 to-white text-blue-800",
  teal: "from-teal-50 to-white text-teal-800",
  slate: "from-slate-100 to-white text-slate-800",
};

export default function AnalysisCard({ title, value, description, tone }) {
  return (
    <div className={`subtle-panel bg-gradient-to-br p-5 ${toneStyles[tone]}`}>
      <p className="text-xs font-semibold uppercase tracking-[0.22em]">{title}</p>
      <h3 className="mt-4 text-2xl font-semibold tracking-tight">{value}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
    </div>
  );
}
