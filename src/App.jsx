import { useState, useMemo } from 'react'
import SliderInput from './components/SliderInput'
import WealthChart from './components/WealthChart'
import MetricCards from './components/MetricCards'
import DataTable from './components/DataTable'
import { calculateProjection } from './utils/calculations'

const fmt = (n) => '$' + Math.round(n).toLocaleString()

const DEFAULTS = {
  currentAge: 30,
  retirementAge: 65,
  startingSalary: 75000,
  cola: 2,
  k401Contribution: 10000,
  irsAnnualIncrease: 500,
  startingK401Balance: 15000,
  k401GrowthRate: 7,
  esopPct: 5,
  startingEsopBalance: 0,
  esopGrowthRate: 13,
}

export default function App() {
  const [inputs, setInputs] = useState(DEFAULTS)

  const set = (key) => (val) => setInputs((prev) => ({ ...prev, [key]: val }))

  const projection = useMemo(() => calculateProjection(inputs), [inputs])
  const finalRow = projection[projection.length - 1]
  const horizon = inputs.retirementAge - inputs.currentAge

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-inner">
          <h1 className="app-title">ESOP &amp; 401k Wealth Calculator</h1>
          <p className="app-subtitle">
            Electrical Consultants, Inc. &mdash; See Your Ownership Potential
          </p>
        </div>
      </header>

      <div className="container">
        {/* Sliders */}
        <div className="slider-panels">
          <div className="slider-panel">
            <h3 className="panel-title">Age &amp; Timeline</h3>
            <div className="panel-grid">
              <SliderInput
                label="Current age"
                value={inputs.currentAge}
                min={18}
                max={Math.min(74, inputs.retirementAge - 1)}
                step={1}
                onChange={set('currentAge')}
                format={(v) => `${v}`}
              />
              <SliderInput
                label="Retirement age"
                value={inputs.retirementAge}
                min={Math.max(40, inputs.currentAge + 1)}
                max={75}
                step={1}
                onChange={set('retirementAge')}
                format={(v) => `${v}`}
                note={`${horizon}-year time horizon`}
              />
            </div>
          </div>

          <div className="slider-panel">
            <h3 className="panel-title">Income</h3>
            <div className="panel-grid">
              <SliderInput
                label="Starting salary"
                value={inputs.startingSalary}
                min={30000}
                max={300000}
                step={1000}
                onChange={set('startingSalary')}
                format={(v) => `$${Number(v).toLocaleString()}`}
              />
              <SliderInput
                label="COLA / annual raise"
                value={inputs.cola}
                min={0}
                max={10}
                step={0.5}
                onChange={set('cola')}
                format={(v) => `${Number(v).toFixed(1)}%`}
              />
            </div>
          </div>

          <div className="slider-panel">
            <h3 className="panel-title">401k Assumptions</h3>
            <div className="panel-grid">
              <SliderInput
                label="Annual contribution"
                value={inputs.k401Contribution}
                min={0}
                max={23500}
                step={500}
                onChange={set('k401Contribution')}
                format={(v) => `$${Number(v).toLocaleString()}`}
                note="IRS limit: $23,500 (grows with annual increase)"
              />
              <SliderInput
                label="Annual contribution increase"
                value={inputs.irsAnnualIncrease}
                min={0}
                max={1000}
                step={50}
                onChange={set('irsAnnualIncrease')}
                format={(v) => `+$${Number(v).toLocaleString()}/yr`}
              />
              <SliderInput
                label="Starting balance"
                value={inputs.startingK401Balance}
                min={0}
                max={200000}
                step={1000}
                onChange={set('startingK401Balance')}
                format={(v) => `$${Number(v).toLocaleString()}`}
              />
              <SliderInput
                label="Avg. annual growth rate"
                value={inputs.k401GrowthRate}
                min={1}
                max={15}
                step={0.5}
                onChange={set('k401GrowthRate')}
                format={(v) => `${Number(v).toFixed(1)}%`}
              />
            </div>
          </div>

          <div className="slider-panel">
            <h3 className="panel-title">ESOP Assumptions</h3>
            <div className="panel-grid">
              <SliderInput
                label="Company contribution (% of salary)"
                value={inputs.esopPct}
                min={0}
                max={25}
                step={0.5}
                onChange={set('esopPct')}
                format={(v) => `${Number(v).toFixed(1)}%`}
              />
              <SliderInput
                label="Avg. annual share growth"
                value={inputs.esopGrowthRate}
                min={1}
                max={25}
                step={0.5}
                onChange={set('esopGrowthRate')}
                format={(v) => `${Number(v).toFixed(1)}%`}
              />
              <SliderInput
                label="Starting ESOP balance"
                value={inputs.startingEsopBalance}
                min={0}
                max={500000}
                step={5000}
                onChange={set('startingEsopBalance')}
                format={(v) => `$${Number(v).toLocaleString()}`}
              />
            </div>
          </div>
        </div>

        {/* Hero headline */}
        {finalRow && (
          <div className="hero-headline">
            Based on these inputs, your ESOP could grow to{' '}
            <strong>{fmt(finalRow.esopValue)}</strong> by retirement.
          </div>
        )}

        {/* Chart */}
        {projection.length > 0 && <WealthChart projection={projection} />}

        {/* Metric cards */}
        {finalRow && <MetricCards finalRow={finalRow} />}

        {/* Data table */}
        {projection.length > 0 && <DataTable projection={projection} />}

        {/* Legal disclaimer */}
        <p className="disclaimer">
          This calculator is for illustrative purposes only and does not constitute a guarantee of
          future investment performance. ESOP and 401k values are projections based on assumed
          growth rates. Actual results will vary. Past performance is not indicative of future
          results. Annual share valuations are conducted by an independent appraiser. Consult your
          financial advisor for personalized guidance.
        </p>
      </div>
    </div>
  )
}
