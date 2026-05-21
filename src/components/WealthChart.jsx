import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from 'chart.js'
import { Line } from 'react-chartjs-2'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip, Legend)

const fmt = (n) => '$' + Math.round(n).toLocaleString()

export default function WealthChart({ projection }) {
  const labels = projection.map((r) => `Age ${r.age}`)

  const data = {
    labels,
    datasets: [
      {
        label: 'ESOP value',
        data: projection.map((r) => r.esopValue),
        backgroundColor: 'rgba(29, 158, 117, 0.35)',
        borderColor: '#1D9E75',
        borderWidth: 2,
        fill: true,
        tension: 0.4,
        pointRadius: 0,
        pointHoverRadius: 5,
      },
      {
        label: '401k balance',
        data: projection.map((r) => r.k401Balance),
        backgroundColor: 'rgba(55, 138, 221, 0.35)',
        borderColor: '#378ADD',
        borderWidth: 2,
        fill: true,
        tension: 0.4,
        pointRadius: 0,
        pointHoverRadius: 5,
      },
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: 'index', intersect: false },
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: 'rgba(15, 23, 42, 0.92)',
        titleColor: '#e2e8f0',
        bodyColor: '#cbd5e0',
        footerColor: '#94a3b8',
        padding: 12,
        cornerRadius: 8,
        callbacks: {
          label: (ctx) => `  ${ctx.dataset.label}: ${fmt(ctx.raw)}`,
          footer: (items) =>
            `  Total: ${fmt(items.reduce((sum, i) => sum + i.raw, 0))}`,
        },
      },
    },
    scales: {
      x: {
        ticks: {
          color: '#94a3b8',
          font: { size: 11 },
          maxTicksLimit: 12,
        },
        grid: { color: 'rgba(0, 0, 0, 0.05)' },
        border: { color: 'rgba(0, 0, 0, 0.08)' },
      },
      y: {
        stacked: true,
        ticks: {
          color: '#94a3b8',
          font: { size: 11 },
          callback: (v) =>
            v >= 1_000_000
              ? `$${(v / 1_000_000).toFixed(1)}M`
              : `$${(v / 1_000).toFixed(0)}k`,
        },
        grid: { color: 'rgba(0, 0, 0, 0.05)' },
        border: { color: 'rgba(0, 0, 0, 0.08)' },
      },
    },
  }

  return (
    <div className="chart-container">
      <div className="chart-legend">
        <div className="legend-item">
          <span className="legend-swatch" style={{ background: '#1D9E75' }} />
          <span>ESOP value</span>
        </div>
        <div className="legend-item">
          <span className="legend-swatch" style={{ background: '#378ADD' }} />
          <span>401k balance</span>
        </div>
      </div>
      <div className="chart-wrapper">
        <Line data={data} options={options} />
      </div>
    </div>
  )
}
