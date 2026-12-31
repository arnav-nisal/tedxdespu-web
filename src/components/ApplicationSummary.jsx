export default function ApplicationSummary({ rows }) {
  return (
    <dl className="mx-auto mt-7 max-w-lg divide-y divide-white/10 rounded-2xl border border-white/10 bg-black/40 text-left text-sm">
      {rows.map(({ label, value, valueClass = 'font-medium text-gray-200' }) => (
        <div
          key={label}
          className="flex items-center justify-between gap-4 px-5 py-3.5"
        >
          <dt className="text-gray-400 shrink-0">{label}</dt>
          <dd className={`text-right ${valueClass}`}>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
