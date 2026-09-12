export type ClinuxProtectionCardProps = {
  title?: string;
  description?: string;
  status?: string;
};

/** Explains which local data and applications a cleanup tool protects. */
export default function ClinuxProtectionCard({
  title = "Your workspace stays reachable.",
  description = "Browsers, password managers, recording software and unknown system processes stay protected.",
  status = "Protection active",
}: ClinuxProtectionCardProps) {
  const titleId = useId();
  return (
    <aside className="clinux-protection-card" aria-labelledby={titleId}>
      <span className="clinux-protection-icon" aria-hidden="true">◇</span>
      <div>
        <h2 id={titleId}>{title}</h2>
        <p>{description}</p>
      </div>
      <span className="clinux-protection-status">{status}</span>
    </aside>
  );
}
import { useId } from "react";
