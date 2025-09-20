"use client"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const monthlyData = [
  { month: "Jan", submitted: 2400, approved: 1800, pending: 600 },
  { month: "Feb", submitted: 2800, approved: 2100, pending: 700 },
  { month: "Mar", submitted: 3200, approved: 2400, pending: 800 },
  { month: "Apr", submitted: 2900, approved: 2200, pending: 700 },
  { month: "May", submitted: 3400, approved: 2600, pending: 800 },
  { month: "Jun", submitted: 3100, approved: 2400, pending: 700 },
  { month: "Jul", submitted: 3600, approved: 2800, pending: 800 },
  { month: "Aug", submitted: 3300, approved: 2500, pending: 800 },
  { month: "Sep", submitted: 3800, approved: 2900, pending: 900 },
  { month: "Oct", submitted: 3500, approved: 2700, pending: 800 },
  { month: "Nov", submitted: 4000, approved: 3100, pending: 900 },
  { month: "Dec", submitted: 3700, approved: 2900, pending: 800 },
]

export function ClaimsChart() {
  return (
    <div className="h-80">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={monthlyData}>
          <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
          <XAxis dataKey="month" className="text-xs fill-muted-foreground" />
          <YAxis className="text-xs fill-muted-foreground" />
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(var(--card))",
              border: "1px solid hsl(var(--border))",
              borderRadius: "6px",
            }}
          />
          <Line type="monotone" dataKey="submitted" stroke="hsl(var(--chart-1))" strokeWidth={2} name="Submitted" />
          <Line type="monotone" dataKey="approved" stroke="hsl(var(--chart-2))" strokeWidth={2} name="Approved" />
          <Line type="monotone" dataKey="pending" stroke="hsl(var(--chart-3))" strokeWidth={2} name="Pending" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
