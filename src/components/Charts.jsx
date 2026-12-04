import { motion } from 'framer-motion';

// Small animated charts. Numbers come straight from the project reports.

export function Bars({ rows, max, min = 0, format, highlight, caption, refLine }) {
  const pct = (v) => ((v - min) / (max - min)) * 100;
  return (
    <figure className="chart">
      <div className="bars" role="img" aria-label={caption}>
        {rows.map((r, i) => (
          <div className="bar-row" key={r.label}>
            <span className="bar-label">{r.label}</span>
            <span className="bar-track">
              <motion.span
                className={`bar-fill ${highlight(r) ? 'hi' : ''}`}
                initial={{ width: 0 }}
                animate={{ width: `${pct(r.value)}%` }}
                transition={{ duration: 0.8, delay: 0.1 + i * 0.08, ease: [0.2, 0.7, 0.2, 1] }}
              />
              {refLine && i === 0 && (
                <span className="ref-line" style={{ left: `${pct(refLine.value)}%`, height: `calc(${rows.length * 100}% + ${(rows.length - 1) * 10}px)` }}>
                  <span>{refLine.label}</span>
                </span>
              )}
            </span>
            <span className={`bar-value ${highlight(r) ? 'hi' : ''}`}>{format(r.value)}</span>
          </div>
        ))}
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export function ScalingChart() {
  const nodes = [1, 2, 4, 8];
  const series = [
    { name: 'K-means', cls: 'navy', values: [182.1, 157.1, 109.5, 136.7] },
    { name: 'Cosine similarity', cls: 'blue', values: [37.2, 34.4, 28.4, 23.5] },
  ];
  const W = 520, H = 260, L = 44, R = 16, T = 18, B = 36;
  const x = (i) => L + (i * (W - L - R)) / (nodes.length - 1);
  const y = (v) => T + (1 - v / 200) * (H - T - B);
  return (
    <figure className="chart">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby="scaling-title" className="line-chart">
        <title id="scaling-title">
          Average run time by number of nodes. K-means: 182, 157, 110, 137 seconds. Cosine similarity: 37, 34, 28, 24 seconds.
        </title>
        {[0, 50, 100, 150, 200].map((v) => (
          <g key={v}>
            <line x1={L} x2={W - R} y1={y(v)} y2={y(v)} className="grid" />
            <text x={L - 8} y={y(v) + 4} textAnchor="end" className="tick">{v}s</text>
          </g>
        ))}
        {nodes.map((n, i) => (
          <text key={n} x={x(i)} y={H - 10} textAnchor="middle" className="tick">
            {n} node{n > 1 ? 's' : ''}
          </text>
        ))}
        {series.map((s, si) => (
          <g key={s.name} className={s.cls}>
            <motion.polyline
              fill="none"
              strokeWidth="2.5"
              points={s.values.map((v, i) => `${x(i)},${y(v)}`).join(' ')}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.1, delay: 0.2 + si * 0.3 }}
            />
            {s.values.map((v, i) => (
              <motion.circle
                key={i} cx={x(i)} cy={y(v)} r="4.5"
                initial={{ scale: 0 }} animate={{ scale: 1 }}
                transition={{ delay: 0.3 + si * 0.3 + i * 0.25 }}
              >
                <title>{`${s.name}, ${nodes[i]} node${nodes[i] > 1 ? 's' : ''}: ${v} s`}</title>
              </motion.circle>
            ))}
            <text x={x(3) - 4} y={y(s.values[3]) - 12} textAnchor="end" className="series-label">{s.name}</text>
          </g>
        ))}
        <text x={x(2)} y={y(109.5) + 22} textAnchor="middle" className="tick strong">fastest at 4 nodes</text>
      </svg>
      <figcaption>Average run time as worker nodes are added. K-means gets slower past 4 nodes.</figcaption>
    </figure>
  );
}

export function ModelsChart() {
  const rows = [
    { label: 'Logistic Regression', value: 88.89 },
    { label: 'SVM', value: 88.89 },
    { label: 'Random Forest', value: 86.67 },
    { label: 'KNN', value: 84.44 },
    { label: 'Decision Tree', value: 70.0 },
  ];
  return (
    <Bars
      rows={rows}
      min={50}
      max={100}
      format={(v) => `${v.toFixed(1)}%`}
      highlight={(r) => r.value > 88}
      caption="Test accuracy of five classifiers (axis starts at 50%)."
    />
  );
}

export function CplChart({ data, average }) {
  return (
    <Bars
      rows={data}
      max={160}
      format={(v) => `$${v.toFixed(0)}`}
      highlight={(r) => r.win}
      refLine={{ value: average, label: `avg $${average.toFixed(0)}` }}
      caption="Cost per lead (CAD) for past Meta ads, Dec 2025 to Jan 2026. Lower is better."
    />
  );
}

export function SchemaDiagram() {
  const boxes = [
    ['Passenger', 20, 20], ['Ride', 200, 20], ['Driver', 380, 20],
    ['Payment', 20, 130], ['Route', 200, 130], ['Vehicle', 380, 130],
    ['Promotion', 20, 240], ['Feedback', 200, 240], ['+ 3 more', 380, 240],
  ];
  const links = [[0, 1], [1, 2], [1, 3], [1, 4], [2, 5], [3, 6], [1, 7]];
  const c = (i) => [boxes[i][1] + 60, boxes[i][2] + 20];
  return (
    <figure className="chart">
      <svg viewBox="0 0 520 290" role="img" aria-label="Simplified entity diagram of the Voiture database" className="schema">
        {links.map(([a, b], i) => {
          const [x1, y1] = c(a);
          const [x2, y2] = c(b);
          return (
            <motion.line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }} />
          );
        })}
        {boxes.map(([name, x, y], i) => (
          <motion.g key={name} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <rect x={x} y={y} width="120" height="40" rx="8" className={name === 'Ride' ? 'core' : ''} />
            <text x={x + 60} y={y + 25} textAnchor="middle">{name}</text>
          </motion.g>
        ))}
      </svg>
      <figcaption>Core of the 11-table schema. Every ride links passengers, drivers, routes and payments.</figcaption>
    </figure>
  );
}
