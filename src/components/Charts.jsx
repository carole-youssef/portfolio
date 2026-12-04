// Small hand-made SVG charts. Numbers come straight from the project reports.

const INK = 'var(--ink-soft)';
const GRID = 'var(--line)';

export function ScalingChart() {
  const nodes = [1, 2, 4, 8];
  const series = [
    { name: 'K-means', color: 'var(--accent-warm)', values: [182.1, 157.1, 109.5, 136.7] },
    { name: 'Cosine similarity', color: 'var(--accent-cool)', values: [37.2, 34.4, 28.4, 23.5] },
  ];
  const W = 520, H = 280, L = 48, R = 20, T = 20, B = 44;
  const x = (i) => L + (i * (W - L - R)) / (nodes.length - 1);
  const y = (v) => T + (1 - v / 200) * (H - T - B);
  return (
    <figure className="chart">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby="scaling-title">
        <title id="scaling-title">
          Average run time by number of nodes. K-means: 182, 157, 110, 137 seconds. Cosine similarity: 37, 34, 28, 24 seconds.
        </title>
        {[0, 50, 100, 150, 200].map((v) => (
          <g key={v}>
            <line x1={L} x2={W - R} y1={y(v)} y2={y(v)} stroke={GRID} />
            <text x={L - 8} y={y(v) + 4} textAnchor="end" fontSize="11" fill={INK}>{v}s</text>
          </g>
        ))}
        {nodes.map((n, i) => (
          <text key={n} x={x(i)} y={H - B + 20} textAnchor="middle" fontSize="11" fill={INK}>
            {n} node{n > 1 ? 's' : ''}
          </text>
        ))}
        {series.map((s) => (
          <g key={s.name}>
            <polyline
              fill="none"
              stroke={s.color}
              strokeWidth="2.5"
              points={s.values.map((v, i) => `${x(i)},${y(v)}`).join(' ')}
            />
            {s.values.map((v, i) => (
              <circle key={i} cx={x(i)} cy={y(v)} r="4" fill={s.color} />
            ))}
            <text x={x(3) - 6} y={y(s.values[3]) - 12} textAnchor="end" fontSize="12" fontWeight="600" fill={s.color}>
              {s.name}
            </text>
          </g>
        ))}
        <text x={x(2)} y={y(109.5) + 22} textAnchor="middle" fontSize="11" fill={INK}>fastest at 4</text>
      </svg>
      <figcaption>Average run time as worker nodes are added. K-means gets slower past 4 nodes.</figcaption>
    </figure>
  );
}

export function ModelsChart() {
  const models = [
    ['Logistic Regression', 88.89],
    ['SVM', 88.89],
    ['Random Forest', 86.67],
    ['KNN', 84.44],
    ['Decision Tree', 70.0],
  ];
  const W = 520, rowH = 38, L = 150, R = 56, T = 8;
  const H = T + models.length * rowH + 8;
  const w = (v) => ((v - 50) / 50) * (W - L - R);
  return (
    <figure className="chart">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby="models-title">
        <title id="models-title">
          Test accuracy by model: Logistic Regression 88.9%, SVM 88.9%, Random Forest 86.7%, KNN 84.4%, Decision Tree 70.0%.
        </title>
        {models.map(([name, v], i) => {
          const top = T + i * rowH;
          const best = v > 88;
          return (
            <g key={name}>
              <text x={L - 10} y={top + 20} textAnchor="end" fontSize="12" fill={INK}>{name}</text>
              <rect x={L} y={top + 6} width={w(v)} height="20" rx="4" fill={best ? 'var(--accent-cool)' : 'var(--line-strong)'} />
              <text x={L + w(v) + 8} y={top + 20} fontSize="12" fontWeight={best ? 700 : 400} fill="var(--ink)">
                {v.toFixed(1)}%
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption>Test accuracy of five classifiers (axis starts at 50%).</figcaption>
    </figure>
  );
}

export function CplChart({ data, average }) {
  const W = 520, rowH = 32, L = 130, R = 64, T = 8;
  const H = T + data.length * rowH + 30;
  const max = 160;
  const w = (v) => (v / max) * (W - L - R);
  const avgX = L + w(average);
  return (
    <figure className="chart">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby="cpl-title">
        <title id="cpl-title">
          Cost per lead by past ad. {data.map((d) => `${d.label} $${d.value.toFixed(2)}`).join(', ')}. Account average ${average}.
        </title>
        {data.map((d, i) => {
          const top = T + i * rowH;
          return (
            <g key={d.label}>
              <text x={L - 10} y={top + 18} textAnchor="end" fontSize="12" fill={INK}>{d.label}</text>
              <rect x={L} y={top + 5} width={w(d.value)} height="18" rx="4" fill={d.win ? 'var(--accent-cool)' : 'var(--line-strong)'} />
              <text x={L + w(d.value) + 8} y={top + 18} fontSize="12" fontWeight={d.win ? 700 : 400} fill="var(--ink)">
                ${d.value.toFixed(0)}
              </text>
            </g>
          );
        })}
        <line x1={avgX} x2={avgX} y1={T} y2={H - 24} stroke="var(--accent-warm)" strokeDasharray="4 4" strokeWidth="1.5" />
        <text x={avgX} y={H - 8} textAnchor="middle" fontSize="11" fill="var(--accent-warm)">
          average ${average.toFixed(0)}
        </text>
      </svg>
      <figcaption>Cost per lead (CAD) for past Meta ads, Dec 2025 to Jan 2026. Lower is better.</figcaption>
    </figure>
  );
}
