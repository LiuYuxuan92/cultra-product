type WeeklyPreviewProps = {
  items: { title: string; desc: string; status: string; accent: 'ok' | 'warm' }[];
};

export function WeeklyPreview({ items }: WeeklyPreviewProps) {
  return (
    <article className="simpleCard">
      <div className="cardTitle">每周计划预览</div>
      {items.map((item) => (
        <div key={item.title} className="listItem">
          <div>
            <b>{item.title}</b>
            <span>{item.desc}</span>
          </div>
          <span className={item.accent === 'warm' ? 'labelWarm' : 'labelOk'}>{item.status}</span>
        </div>
      ))}
    </article>
  );
}
