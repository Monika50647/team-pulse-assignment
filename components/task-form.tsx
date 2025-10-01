"use client"

import type React from "react"

import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import type { RootState } from "@/src/redux/store"
import { assignTask } from "@/src/redux/slices/membersSlice"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function TaskForm() {
  const dispatch = useDispatch()
  const members = useSelector((s: RootState) => s.members.members)
  const [memberId, setMemberId] = useState<string>("")
  const [title, setTitle] = useState("")
  const [dueDate, setDueDate] = useState("")

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!memberId || !title || !dueDate) return
    dispatch(assignTask({ memberId, title, dueDate }) as any)
    setTitle("")
    setDueDate("")
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Assign Task</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={onSubmit} className="grid gap-3">
          <select
            className="h-10 rounded-md border bg-background px-3 text-sm"
            value={memberId}
            onChange={(e) => setMemberId(e.target.value)}
          >
            <option value="">Select member</option>
            {members.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </select>
          <Input placeholder="Task title" value={title} onChange={(e) => setTitle(e.target.value)} />
          <Input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
          <Button type="submit">Assign</Button>
        </form>
      </CardContent>
    </Card>
  )
}
