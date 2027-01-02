interface Props {
  label: string;
  value: string | number;
  note?: string;
  noteClass?: string;
}

export default function StatCard({ label, value, note, noteClass = 'text-text-secondary' }: Props) {
  return (
    <div className="rounded-2xl border border-border-subtle p-5">
      <p className="text-b3-regular text-text-secondary">{label}</p>
      <p className="text-h4-bold">{value}</p>
      {note && <p className={`text-b3-regular ${noteClass}`}>{note}</p>}
    </div>
  );
}
