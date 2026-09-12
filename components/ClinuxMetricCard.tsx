export type ClinuxMetricCardProps = {
  label: string;
  value: string;
  detail: string;
  icon?: string;
  progress?: number;
};

/** A compact, accessible metric card for Linux resource dashboards. */
export default function ClinuxMetricCard({ label, value, detail, icon, progress }: ClinuxMetricCardProps) {
  const boundedProgress = progress === undefined ? undefined : Math.min(100, Math.max(0, progress));

  return (
    <article className="clinux-metric-card" aria-label={`${label}: ${value}`}>
      <div className="clinux-metric-heading">
        <span>{label}</span>
        {icon ? <span aria-hidden="true">{icon}</span> : null}
      </div>
      <strong className="clinux-metric-value">{value}</strong>
      <p>{detail}</p>
      {boundedProgress !== undefined ? (
        <progress value={boundedProgress} max={100} aria-label={`${label} usage`} />
      ) : null}
    </article>
  );
}
