import ModulePlaceholder from "../../components/common/ModulePlaceholder";

export default function MahasiswaPlaceholderPage({ title, subtitle, phaseLabel, notes }) {
  return (
    <ModulePlaceholder
      title={title}
      subtitle={subtitle}
      phaseLabel={phaseLabel}
      notes={notes}
    />
  );
}
