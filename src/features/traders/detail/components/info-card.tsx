export default function InfoCard({ title, rows }: { title: string; rows: string[][] }) {
  return (
    <section className="rounded-2xl border border-border-subtle p-5">
      <h2 className="text-h5-bold">{title}</h2>
      <dl className="mt-3">
        {rows.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-4 border-b border-border-subtle py-3 text-b2-regular last:border-0">
            <dt className="text-text-secondary">{label}</dt>
            <dd className="text-right text-b2-medium">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
