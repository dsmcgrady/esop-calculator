const fmt = (n) => '$' + Math.round(n).toLocaleString()

function getInterval(years) {
  if (years <= 10) return 1
  if (years <= 20) return 2
  return 5
}

export default function DataTable({ projection }) {
  const years = projection.length
  const interval = getInterval(years)
  const shown = projection.filter((r) => r.year % interval === 0 || r.year === years)

  return (
    <div className="table-section">
      <h2 className="section-title">Year-by-Year Projections</h2>
      <div className="table-scroll">
        <table className="data-table">
          <thead>
            <tr>
              <th>Year</th>
              <th>Age</th>
              <th>Salary</th>
              <th>401k Contrib.</th>
              <th>401k Balance</th>
              <th>ESOP Contrib.</th>
              <th>ESOP Value</th>
              <th>Total Wealth</th>
            </tr>
          </thead>
          <tbody>
            {shown.map((r) => (
              <tr key={r.year} className={r.year === years ? 'row-final' : ''}>
                <td className="col-year">Year {r.year}</td>
                <td>{r.age}</td>
                <td>{fmt(r.salary)}</td>
                <td>{fmt(r.k401Contribution)}</td>
                <td className="col-blue">{fmt(r.k401Balance)}</td>
                <td>{fmt(r.esopContribution)}</td>
                <td className="col-green">{fmt(r.esopValue)}</td>
                <td className="col-total">{fmt(r.totalWealth)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
