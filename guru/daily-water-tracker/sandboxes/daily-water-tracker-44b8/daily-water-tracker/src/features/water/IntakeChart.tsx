import { Icon } from "../../components/Icon";
import { formatDay } from "./dates";
import { DAILY_GOAL, type DayTotal } from "./types";

const number = new Intl.NumberFormat("en-US");
const compact = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 });

function Plot({ totals }: { totals: DayTotal[] }) {
  const max = Math.max(DAILY_GOAL, ...totals.map(({ amount }) => amount));
  const step = Math.ceil(max / 2000) * 500;
  const top = step * 5;
  const y = (amount: number) => 200 - amount / top * 200;
  const x = (index: number) => index * 20;
  const ticks = [0, 7, 14, 21, 29];
  return (
    <div className="plot" aria-label="Water intake by day">
      <div className="plot-axis" aria-hidden="true">{[5, 4, 3, 2, 1, 0].map((i) => <span key={i}>{top >= 10000 ? compact.format(step * i) : number.format(step * i)}</span>)}</div>
      <div className="plot-body">
        <svg className="plot-svg" viewBox="0 0 580 200" preserveAspectRatio="none" role="img" aria-label={`Daily water intake from ${formatDay(totals[0].day, true)} to ${formatDay(totals[29].day, true)}`}>
          <desc>{totals.map(({ day, amount }) => `${formatDay(day)}: ${number.format(amount)} ml`).join("; ")}</desc>
          {[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1="0" x2="580" y1={y(step * i)} y2={y(step * i)} className="gridline" />)}
          <line x1="0" x2="580" y1={y(DAILY_GOAL)} y2={y(DAILY_GOAL)} className="goal-line" />
          <polyline className="intake-line" points={totals.map(({ amount }, i) => `${x(i)},${y(amount)}`).join(" ")} />
          {totals.map(({ day, amount }, i) => <g key={day} className="plot-point">
            <title>{formatDay(day, true)}: {number.format(amount)} ml</title>
            <rect x={x(i) - 9} y="0" width="18" height="202" fill="transparent" />
            <line className="point-marker" x1={x(i) - 1} x2={x(i) + 1} y1={y(amount)} y2={y(amount)} />
          </g>)}
        </svg>
        <div className="plot-dates" aria-hidden="true">{ticks.map((i) => <span key={i} style={{ left: `${i / 29 * 100}%` }}>{formatDay(totals[i].day)}</span>)}</div>
      </div>
    </div>
  );
}

export function IntakeChart({ totals, failed }: { totals?: DayTotal[]; failed: boolean }) {
  return (
    <section className="panel chart" aria-labelledby="chart-title">
      <div className="panel-title"><Icon name="chart" /><h2 id="chart-title">30-day intake</h2></div>
      <p className="muted">Daily totals in millilitres, including days with no entries.</p>
      <div className="legend"><span><i className="intake-key" />Daily intake</span><span><i className="goal-key" />2,000 ml goal</span></div>
      {totals ? <Plot totals={totals} /> : <div className="plot-placeholder">{failed ? "Chart is unavailable" : "Loading daily totals…"}</div>}
    </section>
  );
}
