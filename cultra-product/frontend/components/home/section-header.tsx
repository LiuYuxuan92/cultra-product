type SectionHeaderProps = {
  title: string;
  subtitle: string;
  right?: string;
};

export function SectionHeader({ title, subtitle, right }: SectionHeaderProps) {
  return (
    <div className="sectionHead">
      <div>
        <h3>{title}</h3>
        <div className="subtle">{subtitle}</div>
      </div>
      {right ? <span className="subtle">{right}</span> : null}
    </div>
  );
}
