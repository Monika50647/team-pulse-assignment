"use client"

import { useDispatch, useSelector } from "react-redux"
import type { RootState } from "@/src/redux/store"
import { updateTaskProgress } from "@/src/redux/slices/membersSlice"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

function ProgressBar({ value }: { value: number }) {
  return (
    <div className="h-2 w-full rounded bg-muted">
      <div className="h-2 rounded bg-primary" style={{ width: `${value}%` }} />
    </div>
  )
}

export function TaskList() {
  const dispatch = useDispatch()
  const currentUserId = useSelector((s: RootState) => s.role.currentUserId)
  const tasks = useSelector((s: RootState) => {
    const id = s.role.currentUserId
    const m = s.members.members.find((m) => m.id === id)
    return m?.tasks ?? []
  })

  if (!currentUserId) return null

  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Tasks</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-3">
        {tasks.length === 0 && <div className="text-sm text-muted-foreground">No tasks yet.</div>}
        {tasks.map((t) => (
          <div key={t.id} className="rounded-md border p-3">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">{t.title}</div>
                <div className="text-xs text-muted-foreground">Due: {t.dueDate}</div>
              </div>
              <div className="text-sm">
                {t.progress}% {t.completed && <span className="ml-1 text-emerald-600">Completed</span>}
              </div>
            </div>
            <div className="mt-2">
              <ProgressBar value={t.progress} />
            </div>
            <div className="mt-2 flex items-center gap-2">
              <Button
                variant="outline"
                onClick={() =>
                  dispatch(updateTaskProgress({ memberId: currentUserId, taskId: t.id, delta: -10 }) as any)
                }
              >
                -10%
              </Button>
              <Button
                onClick={() =>
                  dispatch(updateTaskProgress({ memberId: currentUserId, taskId: t.id, delta: 10 }) as any)
                }
              >
                +10%
              </Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
