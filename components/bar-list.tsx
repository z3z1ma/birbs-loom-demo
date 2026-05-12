import type { CountDatum } from "@/lib/types";

type BarListProps = {
  data: CountDatum[];
  emptyLabel: string;
};

export function BarList({ data, emptyLabel }: BarListProps) {
  const max = Math.max(...data.map((item) => item.count), 0);

  if (data.length === 0 || max === 0) {
    return <p className="muted">{emptyLabel}</p>;
  }

  return (
    <div className="bar-list">
      {data.map((item) => (
        <div className="bar-row" key={item.label}>
          <div className="bar-label" title={item.label}>
            {item.label}
          </div>
          <div className="bar-track" aria-hidden="true">
            <div className="bar-fill" style={{ width: `${Math.max((item.count / max) * 100, 3)}%` }} />
          </div>
          <div className="bar-value">{item.count.toLocaleString()}</div>
        </div>
      ))}
    </div>
  );
}
