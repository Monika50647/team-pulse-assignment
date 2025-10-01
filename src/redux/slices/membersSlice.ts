"use client"

import { createAsyncThunk, createSlice, nanoid, type PayloadAction } from "@reduxjs/toolkit"

export type Status = "Working" | "Break" | "Meeting" | "Offline"

export type Task = {
  id: string
  title: string
  dueDate: string // ISO
  progress: number // 0..100
  completed: boolean
}

export type Member = {
  id: string
  name: string
  avatar: string
  status: Status
  lastActive: number // epoch ms
  tasks: Task[]
}

type MembersState = {
  members: Member[]
  loading: boolean
  error: string | null
}

const initialState: MembersState = {
  members: [],
  loading: false,
  error: null,
}

const randomStatus = (): Status => {
  const pool: Status[] = ["Working", "Break", "Meeting", "Offline"]
  return pool[Math.floor(Math.random() * pool.length)]
}

export const fetchMembers = createAsyncThunk<Member[]>("members/fetch", async () => {
  const res = await fetch("https://randomuser.me/api/?results=8&seed=team-pulse")
  const data = await res.json()
  const now = Date.now()
  const members: Member[] = data.results.map((u: any) => ({
    id: u.login.uuid as string,
    name: `${u.name.first} ${u.name.last}`,
    avatar: u.picture.medium,
    status: randomStatus(),
    lastActive: now,
    tasks: [],
  }))
  return members
})

type AssignTaskPayload = { memberId: string; title: string; dueDate: string }
type UpdateStatusPayload = { memberId: string; status: Status }
type UpdateProgressPayload = { memberId: string; taskId: string; delta: number }
type SetProgressPayload = { memberId: string; taskId: string; progress: number }
type CheckInactivityPayload = { now: number; timeoutMs: number }

const membersSlice = createSlice({
  name: "members",
  initialState,
  reducers: {
    updateStatus: (state, action: PayloadAction<UpdateStatusPayload>) => {
      const m = state.members.find((m) => m.id === action.payload.memberId)
      if (m) {
        m.status = action.payload.status
        m.lastActive = Date.now()
      }
    },
    assignTask: (state, action: PayloadAction<AssignTaskPayload>) => {
      const m = state.members.find((mem) => mem.id === action.payload.memberId)
      if (m) {
        m.tasks.push({
          id: nanoid(),
          title: action.payload.title,
          dueDate: action.payload.dueDate,
          progress: 0,
          completed: false,
        })
      }
    },
    updateTaskProgress: (state, action: PayloadAction<UpdateProgressPayload>) => {
      const m = state.members.find((mem) => mem.id === action.payload.memberId)
      if (!m) return
      const t = m.tasks.find((t) => t.id === action.payload.taskId)
      if (!t) return
      const next = Math.max(0, Math.min(100, t.progress + action.payload.delta))
      t.progress = next
      t.completed = next === 100
    },
    setTaskProgress: (state, action: PayloadAction<SetProgressPayload>) => {
      const m = state.members.find((mem) => mem.id === action.payload.memberId)
      if (!m) return
      const t = m.tasks.find((t) => t.id === action.payload.taskId)
      if (!t) return
      const next = Math.max(0, Math.min(100, action.payload.progress))
      t.progress = next
      t.completed = next === 100
    },
    checkInactivityAndReset: (state, action: PayloadAction<CheckInactivityPayload>) => {
      const { now, timeoutMs } = action.payload
      for (const m of state.members) {
        if (m.status !== "Offline" && now - m.lastActive > timeoutMs) {
          m.status = "Offline"
        }
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMembers.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchMembers.fulfilled, (state, action) => {
        state.loading = false
        state.members = action.payload
      })
      .addCase(fetchMembers.rejected, (state) => {
        state.loading = false
        state.error = "Failed to load members"
      })
  },
})

export const { updateStatus, assignTask, updateTaskProgress, setTaskProgress, checkInactivityAndReset } =
  membersSlice.actions

export default membersSlice.reducer
