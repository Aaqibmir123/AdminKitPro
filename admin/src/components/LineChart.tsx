type LineChartProps = {
  values: number[];
  labels: string[];
  height?: number;
};

const buildPath = (values: number[], width: number, height: number) => {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = Math.max(1, max - min);
  const step = width / Math.max(1, values.length - 1);

  return values
    .map((value, index) => {
      const x = index * step;
      const normalized = (value - min) / range;
      const y = height - normalized * (height * 0.82) - height * 0.08;
      return `${index === 0 ? "M" : "L"} ${x.toFixed(2)} ${y.toFixed(2)}`;
    })
    .join(" ");
};

export function LineChart({ values, labels, height = 300 }: LineChartProps) {
  const width = 960;
  const path = buildPath(values, width, height);
  const areaPath = `${path} L ${width} ${height} L 0 ${height} Z`;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = Math.max(1, max - min);
  const step = width / Math.max(1, values.length - 1);

  return (
    <div className="line-chart-wrap">
      <svg className="line-chart" viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Revenue trend chart">
        <defs>
          <linearGradient id="chart-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="rgba(79, 70, 229, 0.28)" />
            <stop offset="100%" stopColor="rgba(79, 70, 229, 0)" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((line) => (
          <line key={line} x1="0" x2={width} y1={height * line} y2={height * line} className="chart-grid-line" />
        ))}
        <path d={areaPath} className="chart-area" />
        <path d={path} className="chart-line" />
        {values.map((value, index) => {
          const x = index * step;
          const normalized = (value - min) / range;
          const y = height - normalized * (height * 0.82) - height * 0.08;
          return <circle key={labels[index]} cx={x} cy={y} r={index === values.length - 2 ? 8 : 7} className="chart-point" />;
        })}
      </svg>
      <div className="line-chart-labels">
        {labels.map((label) => (
          <span key={label}>{label}</span>
        ))}
      </div>
    </div>
  );
}

