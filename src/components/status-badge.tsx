const TONES = {
  green: 'bg-success-light text-primary-active',
  orange: 'bg-warning-subtle text-warning-hover',
  red: 'bg-error-light text-error-base',
  grey: 'bg-background-card text-text-secondary',
  blue: 'bg-blue-50 text-blue-700',
};

export default function StatusBadge({ tone, label }: { tone: keyof typeof TONES; label: string }) {
  return <span className={`inline-block rounded-full px-3 py-1 text-b3-medium ${TONES[tone]}`}>● {label}</span>;
}
