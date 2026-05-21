export function calculateProjection(inputs) {
  const {
    currentAge,
    retirementAge,
    startingSalary,
    cola,
    k401Contribution,
    irsAnnualIncrease,
    startingK401Balance,
    k401GrowthRate,
    esopPct,
    startingEsopBalance,
    esopGrowthRate,
  } = inputs

  const years = Math.max(0, retirementAge - currentAge)
  if (years === 0) return []

  const rows = []
  let salary = startingSalary
  let k401 = startingK401Balance
  let esop = startingEsopBalance

  for (let y = 1; y <= years; y++) {
    if (y > 1) salary = salary * (1 + cola / 100)

    // 401k contribution grows each year alongside the IRS limit increase
    const k401Contrib = k401Contribution + irsAnnualIncrease * (y - 1)
    const esopContrib = salary * (esopPct / 100)

    k401 = k401 * (1 + k401GrowthRate / 100) + k401Contrib
    esop = esop * (1 + esopGrowthRate / 100) + esopContrib

    rows.push({
      year: y,
      age: currentAge + y,
      salary: Math.round(salary),
      k401Contribution: Math.round(k401Contrib),
      k401Balance: Math.round(k401),
      esopContribution: Math.round(esopContrib),
      esopValue: Math.round(esop),
      totalWealth: Math.round(k401 + esop),
    })
  }

  return rows
}
