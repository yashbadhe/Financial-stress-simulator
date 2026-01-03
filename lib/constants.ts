export interface VehicleData {
  id: string
  monthlyEmi: number
  baseDscr: number
  riskCategory: "Low" | "Medium" | "High"
  baseRevenue: number
}

export interface ClientData {
  name: string
  revenueContribution: number
  marketShare: number
}

export interface GstData {
  month: string
  input: number
  output: number
  anomaly: boolean
}

export const FLEET_DATA: VehicleData[] = [
  { id: "VH-001", monthlyEmi: 45000, baseDscr: 1.45, riskCategory: "Low", baseRevenue: 120000 },
  { id: "VH-002", monthlyEmi: 38000, baseDscr: 1.32, riskCategory: "Low", baseRevenue: 105000 },
  { id: "VH-003", monthlyEmi: 52000, baseDscr: 1.18, riskCategory: "Medium", baseRevenue: 135000 },
  { id: "VH-004", monthlyEmi: 41000, baseDscr: 0.95, riskCategory: "High", baseRevenue: 95000 },
  { id: "VH-005", monthlyEmi: 48000, baseDscr: 1.55, riskCategory: "Low", baseRevenue: 140000 },
  { id: "VH-006", monthlyEmi: 35000, baseDscr: 1.28, riskCategory: "Low", baseRevenue: 98000 },
  { id: "VH-007", monthlyEmi: 55000, baseDscr: 1.05, riskCategory: "Medium", baseRevenue: 145000 },
  { id: "VH-008", monthlyEmi: 42000, baseDscr: 1.42, riskCategory: "Low", baseRevenue: 125000 },
  { id: "VH-009", monthlyEmi: 46000, baseDscr: 1.12, riskCategory: "Medium", baseRevenue: 115000 },
  { id: "VH-010", monthlyEmi: 39000, baseDscr: 0.88, riskCategory: "High", baseRevenue: 85000 },
]

export const CLIENT_DATA: ClientData[] = [
  { name: "Apex Logistics", revenueContribution: 450000, marketShare: 25 },
  { name: "Global Haulers", revenueContribution: 320000, marketShare: 18 },
  { name: "Swift Cargo", revenueContribution: 280000, marketShare: 15 },
  { name: "Express Freight", revenueContribution: 210000, marketShare: 12 },
  { name: "Reliable Trans", revenueContribution: 180000, marketShare: 10 },
]

export const GST_DATA: GstData[] = [
  { month: "Jul", input: 85000, output: 120000, anomaly: false },
  { month: "Aug", input: 92000, output: 125000, anomaly: false },
  { month: "Sep", input: 78000, output: 135000, anomaly: true },
  { month: "Oct", input: 88000, output: 130000, anomaly: false },
  { month: "Nov", input: 95000, output: 145000, anomaly: false },
  { month: "Dec", input: 82000, output: 140000, anomaly: false },
]
