"use client"

import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import type { Member } from "@/src/redux/slices/membersSlice"

function StatusBadge({ status }: { status: Member["status"] }) {
  const color =
    status === "Working"
      ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-100"
      : status === "Meeting"
        ? "bg-sky-100 text-sky-800 dark:bg-sky-900 dark:text-sky-100"
        : status === "Break"
          ? "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-100"
          : "bg-zinc-200 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200"
  return <span className={`px-2 py-0.5 text-xs rounded ${color}`}>{status}</span>
}

export function MemberCard({ member }: { member: Member }) {
  const activeTasks = member.tasks.filter((t) => !t.completed).length
  return (
    <Card>
      <CardContent className="flex items-center gap-3 p-4">
        <Image
          src={member.avatar || "/placeholder.svg?height=48&width=48&query=member%20avatar"}
          alt={`${member.name} avatar`}
          width={48}
          height={48}
          className="rounded-full"
        />
        <div className="min-w-0">
          <div className="font-medium truncate">{member.name}</div>
          <div className="mt-1 flex items-center gap-2">
            <StatusBadge status={member.status} />
            <span className="text-xs text-muted-foreground">{activeTasks} active tasks</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
