"use client"

import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

export type RoleType = "lead" | "member"

type RoleState = {
  currentRole: RoleType
  currentUserId: string | null
}

const initialState: RoleState = {
  currentRole: "member",
  currentUserId: null, // set after members load
}

const roleSlice = createSlice({
  name: "role",
  initialState,
  reducers: {
    switchRole: (state, action: PayloadAction<RoleType>) => {
      state.currentRole = action.payload
    },
    setUser: (state, action: PayloadAction<string | null>) => {
      state.currentUserId = action.payload
    },
  },
})

export const { switchRole, setUser } = roleSlice.actions
export default roleSlice.reducer
