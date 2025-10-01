"use client"

import { useMemo, useState } from "react"
import { useSelector } from "react-redux"
import { ReduxProvider } from "@/src/redux/provider"
import type { RootState } from "@/src/redux/store"
import type { Member, Status } from "@/src/redux/slices/membersSlice"
import Header from "@/components/header"
import { SummaryCards } from "@/components/summary-cards"
import { MemberCard } from "@/components/member-card"
import { TaskForm } from "@/components/task-form"
import { StatusSelector } from "@/components/status-selector"
import { TaskList } from "@/components/task-list"
import { StatusPie } from "@/components/status-pie"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

function LeadView() {
  const [filter, setFilter] = useState<"All" | Status>("All")
  const [sort, setSort] = useState<"default" | "activeTasksDesc">("default")
  const members = useSelector((s: RootState) => s.members.members)

  const list = useMemo(() => {
    let arr: Member[] = members
    if (filter !== "All") arr = arr.filter((m) => m.status === filter)
    if (sort === "activeTasksDesc") {
      arr = [...arr].sort((a, b) => {
        const aa = a.tasks.filter((t) => !t.completed).length
        const bb = b.tasks.filter((t) => !t.completed).length
        return bb - aa
      })
    }
    return arr
  }, [members, filter, sort])

  return (
    <div className="grid md:grid-cols-3 gap-4">
      <div className="md:col-span-2 space-y-4">
        <SummaryCards />
        <Card>
          <CardHeader className="pb-3">
            <CardTitle>Team Member Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <select
                className="h-9 rounded-md border bg-background px-3 text-sm"
                value={filter}
                onChange={(e) => setFilter(e.target.value as any)}
              >
                <option value="All">All</option>
                <option value="Working">Working</option>
                <option value="Meeting">Meeting</option>
                <option value="Break">Break</option>
                <option value="Offline">Offline</option>
              </select>
              <select
                className="h-9 rounded-md border bg-background px-3 text-sm"
                value={sort}
                onChange={(e) => setSort(e.target.value as any)}
              >
                <option value="default">Sort: Default</option>
                <option value="activeTasksDesc">Sort: Active Tasks (desc)</option>
              </select>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              {list.map((m) => (
                <MemberCard key={m.id} member={m} />
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
      <div className="space-y-4">
        <TaskForm />
        <StatusPie />
      </div>
    </div>
  )
}

function MemberView() {
  return (
    <div className="grid md:grid-cols-3 gap-4">
      <div className="md:col-span-1">
        <StatusSelector />
      </div>
      <div className="md:col-span-2">
        <TaskList />
      </div>
    </div>
  )
}

function DashboardContent() {
  const role = useSelector((s: RootState) => s.role.currentRole)
  const loading = useSelector((s: RootState) => s.members.loading)

  return (
    <main className="container mx-auto max-w-6xl p-4">
      <Header />
      {loading ? (
        <Card>
          <CardContent className="p-6">Loading team...</CardContent>
        </Card>
      ) : role === "lead" ? (
        <LeadView />
      ) : (
        <MemberView />
      )}
    </main>
  )
}

export default function Page() {
  return (
    <ReduxProvider>
      <DashboardContent />
    </ReduxProvider>
  )
}
