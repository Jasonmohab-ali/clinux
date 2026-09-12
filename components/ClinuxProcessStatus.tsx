export type ClinuxProcessStatusProps = {
  processName: string;
  memory: string;
  cpu: string;
  status?: "Protected" | "Ready to close" | "Running";
};

/** A readable status row for a process list; actions belong in the parent flow. */
export default function ClinuxProcessStatus({ processName, memory, cpu, status = "Running" }: ClinuxProcessStatusProps) {
  return (
    <div className="clinux-process-status" role="group" aria-label={`${processName} process status`}>
      <strong>{processName}</strong>
      <span><span className="clinux-mobile-label">Memory: </span>{memory}</span>
      <span><span className="clinux-mobile-label">CPU: </span>{cpu}</span>
      <span className={status === "Protected" ? "clinux-status-protected" : ""}>{status}</span>
    </div>
  );
}
