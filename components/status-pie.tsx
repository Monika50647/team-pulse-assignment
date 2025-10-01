"use client"

import { useMemo } from "react"
import { useSelector } from "react-redux"
import type { RootState } from "@/src/redux/store"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from "recharts"

export function StatusPie() {
  const members = useSelector((s: RootState) => s.members.members)
  const data = useMemo(() => {
    const counts = { Working: 0, Meeting: 0, Break: 0, Offline: 0 }
    for (const m of members) counts[m.status as keyof typeof counts]++
    return [
      { name: "Working", value: counts.Working, color: "oklch(var(--chart-1))" },
      { name: "Meeting", value: counts.Meeting, color: "oklch(var(--chart-2))" },
      { name: "Break", value: counts.Break, color: "oklch(var(--chart-4))" },
      { name: "Offline", value: counts.Offline, color: "oklch(var(--chart-3))" },
    ]
  }, [members])

  return (
    <Card>
      <CardHeader>
        <CardTitle>Status Distribution</CardTitle>
      </CardHeader>
      <CardContent className="h-[260px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} dataKey="value" nameKey="name" outerRadius={80} label>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={`var(--color-chart-${index + 1})`} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
