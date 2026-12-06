export default function Logo({ width = "100px", className = "" }) {
  return (
    <span
      className={`inline-flex items-center gap-2 whitespace-nowrap font-bold tracking-tight text-slate-900 ${className}`}
      style={{ width }}
      aria-label="Mega Project"
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-lg font-black text-white shadow-sm">
        M
      </span>
      <span className="text-lg">Mega<span className="text-blue-600">Space</span></span>
    </span>
  );
}
