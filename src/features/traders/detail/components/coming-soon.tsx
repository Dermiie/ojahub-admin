export default function ComingSoon({ title }: { title: string }) {
  return (
    <div className="rounded-2xl border border-border-subtle px-6 py-16 text-center">
      <h2 className="text-h5-bold">{title} are coming soon</h2>
      <p className="mt-1 text-b2-regular text-text-secondary">
        We're still working on this tab.
      </p>
    </div>
  );
}
