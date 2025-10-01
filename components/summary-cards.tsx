"use client"

import { useMemo } from "react"
import { useSelector } from "react-redux"
import type { RootState } from "@/src/redux/store"
import type { Status } from "@/src/redux/slices/membersSlice"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const statuses: Status[] = ["Working", "Meeting", "Break", "Offline"]

export function SummaryCards() {
  const members = useSelector((s: RootState) => s.members.members)
  const counts = useMemo(() => {
    const c: Record<Status, number> = {
      Working: 0,
      Meeting: 0,
      Break: 0,
      Offline: 0,
    }
    for (const m of members) c[m.status]++
    return c
  }, [members])

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {statuses.map((st) => (
        <Card key={st}>
          <CardHeader className="py-3">
            <CardTitle className="text-sm font-medium">{st}</CardTitle>
          </CardHeader>
          <CardContent className="py-0 pb-3">
            <div className="text-2xl font-semibold">{counts[st]}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
