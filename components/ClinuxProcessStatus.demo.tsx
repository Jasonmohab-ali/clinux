import ClinuxProcessStatus from "./ClinuxProcessStatus";

export default function ClinuxProcessStatusDemo() {
  return (
    <div style={{ display: "grid", gap: 8, maxWidth: 720 }}>
      <ClinuxProcessStatus processName="Firefox" memory="1.2 GB" cpu="14%" status="Ready to close" />
      <ClinuxProcessStatus processName="Password manager" memory="180 MB" cpu="1%" status="Protected" />
    </div>
  );
}
