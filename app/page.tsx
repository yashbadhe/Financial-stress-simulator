"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Cell,
  PieChart,
  Pie,
} from "recharts"
import { AlertCircle, TrendingDown, Users, ShieldAlert, FileText } from "lucide-react"
import { calculateStressImpact, type StressScenario } from "@/lib/stress-engine"

export default function StressTestDashboard() {
  const [scenario, setScenario] = useState<StressScenario>({
    revenueShock: 0,
    interestRateHike: 0,
    topClientLoss: false,
    gstDelayMonths: 0,
  })

  const results = useMemo(() => calculateStressImpact(scenario), [scenario])

  const riskColors: Record<string, string> = {
    Low: "var(--color-chart-2, #10b981)",
    Medium: "var(--color-chart-4, #f59e0b)",
    High: "var(--color-chart-1, #ef4444)",
  }

  return (
    <div className="min-h-screen bg-muted/30 p-4 md:p-8 font-sans text-sm">
      <header className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b pb-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Fleet Financial Stress Simulator</h1>
          <p className="text-muted-foreground mt-1">
            Interactive risk assessment for commercial vehicle debt servicing & compliance.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="px-3 py-1">
            v2.4 Analyst Build
          </Badge>
          <div className="text-right">
            <div className="text-xs font-medium uppercase text-muted-foreground">Resilience Score</div>
            <div
              className={`text-lg font-bold ${results.aggregate.totalBelowOne > 3 ? "text-destructive" : "text-primary"}`}
            >
              {results.aggregate.totalBelowOne > 5
                ? "Weak"
                : results.aggregate.totalBelowOne > 2
                  ? "Moderate"
                  : "Strong"}
            </div>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Panel: Controls */}
        <aside className="lg:col-span-3 space-y-6">
          <Card className="border-primary/20">
            <CardHeader className="pb-4">
              <CardTitle className="text-base font-bold flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-primary" />
                Stress Scenario Controls
              </CardTitle>
              <CardDescription>Adjust variables to simulate adverse conditions</CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-semibold uppercase text-muted-foreground tracking-wider">
                    Revenue Shock
                  </label>
                  <span className="font-mono text-primary font-bold">{(scenario.revenueShock * 100).toFixed(0)}%</span>
                </div>
                <Slider
                  value={[scenario.revenueShock * 100]}
                  max={30}
                  step={5}
                  onValueChange={([val]) => setScenario((prev) => ({ ...prev, revenueShock: val / 100 }))}
                />
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-semibold uppercase text-muted-foreground tracking-wider">
                    Interest Rate Hike
                  </label>
                  <span className="font-mono text-primary font-bold">{scenario.interestRateHike.toFixed(2)}%</span>
                </div>
                <Slider
                  value={[scenario.interestRateHike]}
                  max={2}
                  step={0.25}
                  onValueChange={([val]) => setScenario((prev) => ({ ...prev, interestRateHike: val }))}
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <div className="space-y-0.5">
                  <label className="text-xs font-semibold uppercase text-muted-foreground tracking-wider">
                    Top Client Loss
                  </label>
                  <p className="text-[10px] text-muted-foreground">Remove largest revenue contributor</p>
                </div>
                <Switch
                  checked={scenario.topClientLoss}
                  onCheckedChange={(val) => setScenario((prev) => ({ ...prev, topClientLoss: val }))}
                />
              </div>

              <div className="space-y-3 pt-2">
                <label className="text-xs font-semibold uppercase text-muted-foreground tracking-wider">
                  GST Payment Delay
                </label>
                <Select
                  value={scenario.gstDelayMonths.toString()}
                  onValueChange={(val) => setScenario((prev) => ({ ...prev, gstDelayMonths: Number.parseInt(val) }))}
                >
                  <SelectTrigger className="w-full h-9 bg-muted/50">
                    <SelectValue placeholder="Select delay" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0">0 Months (Normal)</SelectItem>
                    <SelectItem value="1">1 Month (Elevated)</SelectItem>
                    <SelectItem value="2">2 Months (Critical)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-primary/5 border-none">
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-bold uppercase tracking-widest text-primary/70">
                Executive Insights
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-3 text-xs leading-relaxed border-l-2 border-primary/20 pl-3">
                <p>
                  {scenario.revenueShock > 0.15
                    ? `Under a ${(scenario.revenueShock * 100).toFixed(0)}% revenue shock, ${(results.aggregate.totalBelowOne / 10).toFixed(2)} of vehicles fall below safe DSCR levels.`
                    : "Fleet stability remains robust under minor revenue fluctuations."}
                </p>
              </div>
              {scenario.topClientLoss && (
                <div className="flex gap-3 text-xs leading-relaxed border-l-2 border-destructive/20 pl-3">
                  <p>
                    Loss of top client increases HHI concentration risk to{" "}
                    {results.concentration.riskLevel.toLowerCase()} levels.
                  </p>
                </div>
              )}
              {scenario.gstDelayMonths > 0 && (
                <div className="flex gap-3 text-xs leading-relaxed border-l-2 border-orange-500/20 pl-3">
                  <p>GST delays create compliance exposure exceeding historical norms.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </aside>

        {/* Main Panel: Metrics and Visualization */}
        <main className="lg:col-span-9 space-y-6">
          {/* Top Row: Aggregate Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="shadow-sm">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Average Fleet DSCR
                  </p>
                  <TrendingDown className="w-4 h-4 text-muted-foreground" />
                </div>
                <div className="mt-2 flex items-baseline gap-2">
                  <h3 className="text-2xl font-bold">{results.aggregate.avgDscr.toFixed(2)}</h3>
                  <span
                    className={`text-[10px] font-semibold ${results.aggregate.avgDscr < 1.1 ? "text-destructive" : "text-emerald-600"}`}
                  >
                    Target: 1.25
                  </span>
                </div>
              </CardContent>
            </Card>
            <Card className="shadow-sm">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Vehicles below DSCR 1.0
                  </p>
                  <AlertCircle className="w-4 h-4 text-destructive" />
                </div>
                <div className="mt-2 flex items-baseline gap-2">
                  <h3 className="text-2xl font-bold">{results.aggregate.totalBelowOne}</h3>
                  <span className="text-[10px] text-muted-foreground">of 10 total</span>
                </div>
              </CardContent>
            </Card>
            <Card className="shadow-sm">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Monthly EMI Shortfall
                  </p>
                  <FileText className="w-4 h-4 text-primary" />
                </div>
                <div className="mt-2 flex items-baseline gap-2">
                  <h3 className="text-2xl font-bold">₹{(results.aggregate.totalEmiShortfall / 1000).toFixed(1)}K</h3>
                  <span className="text-[10px] text-muted-foreground">Total exposure</span>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Chart: DSCR Distribution */}
            <Card>
              <CardHeader className="pb-0">
                <CardTitle className="text-sm font-semibold">Vehicle-Level DSCR Stress Impact</CardTitle>
                <CardDescription className="text-xs">
                  Dynamic Debt Service Coverage Ratio per Vehicle ID
                </CardDescription>
              </CardHeader>
              <CardContent className="h-[250px] pt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={results.vehicles}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.1} />
                    <XAxis dataKey="id" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 10 }} axisLine={false} tickLine={false} domain={[0, 2]} />
                    <Tooltip
                      contentStyle={{
                        borderRadius: "4px",
                        border: "none",
                        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                        fontSize: "10px",
                      }}
                      cursor={{ fill: "rgba(0,0,0,0.05)" }}
                    />
                    <Bar dataKey="currentDscr" radius={[2, 2, 0, 0]}>
                      {results.vehicles.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={riskColors[entry.currentRisk]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Chart: GST Mismatch */}
            <Card>
              <CardHeader className="pb-0 flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-sm font-semibold">GST Compliance Exposure</CardTitle>
                  <CardDescription className="text-xs">Cumulative mismatch trend (₹ Thousand)</CardDescription>
                </div>
                <Badge
                  variant={results.gst.complianceRisk === "Critical Risk" ? "destructive" : "secondary"}
                  className="text-[10px]"
                >
                  {results.gst.complianceRisk}
                </Badge>
              </CardHeader>
              <CardContent className="h-[250px] pt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={results.gst.cumulativeMismatch.map((val, i) => ({
                      month: i,
                      value: val + scenario.gstDelayMonths * 25 * i,
                    }))}
                  >
                    <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.1} />
                    <XAxis dataKey="month" hide />
                    <YAxis tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                    <Tooltip />
                    <Line type="monotone" dataKey="value" stroke="var(--color-primary)" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Failure Point Identification */}
            <Card className="md:col-span-1">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold">Failure Point Identification</CardTitle>
                <CardDescription className="text-xs">Top 5 vehicles failing first under current stress</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y text-xs">
                  {results.vehicles
                    .sort((a, b) => a.currentDscr - b.currentDscr)
                    .slice(0, 5)
                    .map((v) => (
                      <div
                        key={v.id}
                        className="px-6 py-3 flex items-center justify-between group hover:bg-muted/50 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-2 h-2 rounded-full ${riskColors[v.currentRisk]}`} />
                          <div>
                            <p className="font-bold">{v.id}</p>
                            <p className="text-[10px] text-muted-foreground uppercase">Debt Servicing Risk</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-mono text-primary font-bold">{v.currentDscr.toFixed(2)}</p>
                          <p className="text-[10px] text-destructive">DSCR &lt; 1.0</p>
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>

            {/* Concentration Risk */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold flex items-center gap-2">
                  <Users className="w-4 h-4 text-muted-foreground" />
                  Concentration Shock
                </CardTitle>
                <CardDescription className="text-xs">Client Revenue Analysis & HHI Index</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-center h-[120px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={[
                          { name: "Top 3", value: results.concentration.top3Share },
                          { name: "Others", value: 100 - results.concentration.top3Share },
                        ]}
                        innerRadius={35}
                        outerRadius={50}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        <Cell fill="var(--color-primary)" />
                        <Cell fill="var(--color-muted)" />
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute flex flex-col items-center justify-center">
                    <span className="text-lg font-bold">{results.concentration.top3Share.toFixed(0)}%</span>
                    <span className="text-[8px] uppercase text-muted-foreground">Top 3</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="p-3 bg-muted/40 rounded border">
                    <p className="text-[10px] text-muted-foreground uppercase font-semibold">HHI Index</p>
                    <p className="text-xl font-bold">{results.concentration.hhi.toFixed(0)}</p>
                    <Badge variant="outline" className="text-[8px] mt-1 h-4">
                      {results.concentration.riskLevel}
                    </Badge>
                  </div>
                  <div className="p-3 bg-muted/40 rounded border">
                    <p className="text-[10px] text-muted-foreground uppercase font-semibold">Market Share</p>
                    <p className="text-xl font-bold">{results.concentration.top5Share.toFixed(0)}%</p>
                    <p className="text-[8px] text-muted-foreground mt-1 uppercase">Top 5 Clients</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}
