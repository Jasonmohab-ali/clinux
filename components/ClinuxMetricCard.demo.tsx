import ClinuxMetricCard from "./ClinuxMetricCard";

export default function ClinuxMetricCardDemo() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 16, maxWidth: 560 }}>
      <ClinuxMetricCard label="Memory" value="6.4 GB" detail="of 16 GB available" progress={40} icon="◌" />
      <ClinuxMetricCard label="CPU" value="18%" detail="Across 8 cores" progress={18} icon="◒" />
    </div>
  );
}
