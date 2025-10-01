"use client"

import { useDispatch, useSelector } from "react-redux"
import type { RootState } from "@/src/redux/store"
import { updateStatus } from "@/src/redux/slices/membersSlice"
import type { Status } from "@/src/redux/slices/membersSlice"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const statuses: Status[] = ["Working", "Break", "Meeting", "Offline"]

export function StatusSelector() {
  const dispatch = useDispatch()
  const currentUserId = useSelector((s: RootState) => s.role.currentUserId)
  const currentStatus = useSelector((s: RootState) => {
    const id = s.role.currentUserId
    const m = s.members.members.find((m) => m.id === id)
    return m?.status
  })

  if (!currentUserId) return null

  return (
    <Card>
      <CardHeader>
        <CardTitle>Update Your Status</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-wrap gap-2">
        {statuses.map((st) => (
          <Button
            key={st}
            variant={st === currentStatus ? "default" : "outline"}
            onClick={() => dispatch(updateStatus({ memberId: currentUserId, status: st }) as any)}
          >
            {st}
          </Button>
        ))}
      </CardContent>
    </Card>
  )
}
