import { FLEET_DATA, CLIENT_DATA, type VehicleData } from "./constants"

export interface StressScenario {
  revenueShock: number // 0 to 0.3
  interestRateHike: number // 0 to 0.02
  topClientLoss: boolean
  gstDelayMonths: number // 0, 1, 2
}

export interface StressResult {
  vehicles: (VehicleData & { currentDscr: number; currentRisk: string; emiShortfall: number })[]
  aggregate: {
    totalBelowOne: number
    avgDscr: number
    totalEmiShortfall: number
  }
  concentration: {
    top3Share: number
    top5Share: number
    hhi: number
    riskLevel: "Moderate" | "High"
  }
  gst: {
    complianceRisk: "Normal" | "Elevated Risk" | "Critical Risk"
    cumulativeMismatch: number[]
  }
}

export function calculateStressImpact(scenario: StressScenario): StressResult {
  // 1. Client Concentration & Revenue Adjustment
  const activeClients = scenario.topClientLoss ? CLIENT_DATA.slice(1) : CLIENT_DATA
  const totalBaseRevenue = CLIENT_DATA.reduce((acc, c) => acc + c.revenueContribution, 0)
  const currentTotalRevenue = activeClients.reduce((acc, c) => acc + c.revenueContribution, 0)
  const revenueLossFactor = (totalBaseRevenue - currentTotalRevenue) / totalBaseRevenue

  // Total shock = client loss + additional revenue shock
  const totalRevenueShock = Math.min(1, revenueLossFactor + scenario.revenueShock)

  // 2. Interest Rate Impact on EMI (Simulated)
  // Assuming a typical tenure and floating rate, a 2% hike might increase EMI by ~10-12%
  const emiMultiplier = 1 + scenario.interestRateHike * 5

  // 3. Vehicle Level Impact
  const vehicles = FLEET_DATA.map((v) => {
    const adjustedRevenue = v.baseRevenue * (1 - totalRevenueShock)
    const adjustedEmi = v.monthlyEmi * emiMultiplier

    // DSCR = Operating Income / Debt Service
    // We approximate operating income as a ratio of revenue based on baseDscr
    const baseIncome = v.baseRevenue * ((v.baseDscr * v.monthlyEmi) / v.baseRevenue)
    const currentIncome = baseIncome * (1 - totalRevenueShock)
    const currentDscr = currentIncome / adjustedEmi

    let currentRisk = "Low"
    if (currentDscr < 1.0) currentRisk = "High"
    else if (currentDscr < 1.25) currentRisk = "Medium"

    const emiShortfall = Math.max(0, adjustedEmi - currentIncome)

    return {
      ...v,
      currentDscr,
      currentRisk,
      emiShortfall,
    }
  })

  // 4. Aggregates
  const totalBelowOne = vehicles.filter((v) => v.currentDscr < 1.0).length
  const avgDscr = vehicles.reduce((acc, v) => acc + v.currentDscr, 0) / vehicles.length
  const totalEmiShortfall = vehicles.reduce((acc, v) => acc + v.emiShortfall, 0)

  // 5. Concentration
  const clientRevenues = activeClients.map((c) => c.revenueContribution)
  const totalActiveRevenue = clientRevenues.reduce((acc, r) => acc + r, 0)
  const shares = clientRevenues.map((r) => (r / totalActiveRevenue) * 100)

  const top3Share = shares.slice(0, 3).reduce((acc, s) => acc + s, 0)
  const top5Share = shares.slice(0, 5).reduce((acc, s) => acc + s, 0)
  const hhi = shares.reduce((acc, s) => acc + s * s, 0)
  const concentrationRisk = hhi > 1800 ? "High" : "Moderate"

  // 6. GST Impact
  // GST delay increases compliance risk status
  let gstRisk: "Normal" | "Elevated Risk" | "Critical Risk" = "Normal"
  if (scenario.gstDelayMonths === 1) gstRisk = "Elevated Risk"
  else if (scenario.gstDelayMonths === 2) gstRisk = "Critical Risk"

  return {
    vehicles,
    aggregate: { totalBelowOne, avgDscr, totalEmiShortfall },
    concentration: { top3Share, top5Share, hhi, riskLevel: concentrationRisk },
    gst: { complianceRisk: gstRisk, cumulativeMismatch: [0, 15, 35, 60, 85, 110] }, // Mocked trend
  }
}
