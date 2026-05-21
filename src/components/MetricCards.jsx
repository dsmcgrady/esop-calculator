const fmt = (n) => '$' + Math.round(n).toLocaleString()

export default function MetricCards({ finalRow }) {
  return (
    <div className="metrics-grid">
      <div className="metric-card metric-card--total">
        <p className="metric-label">Total Wealth at Retirement</p>
        <p className="metric-value">{fmt(finalRow.totalWealth)}</p>
        <p className="metric-sub">401k + ESOP combined</p>
      </div>
      <div className="metric-card">
        <p className="metric-label">Final 401k Balance</p>
        <p className="metric-value metric-value--blue">{fmt(finalRow.k401Balance)}</p>
        <p className="metric-sub">Including investment growth</p>
      </div>
      <div className="metric-card">
        <p className="metric-label">Final ESOP Value</p>
        <p className="metric-value metric-value--green">{fmt(finalRow.esopValue)}</p>
        <p className="metric-sub">Including share appreciation</p>
      </div>
    </div>
  )
}
