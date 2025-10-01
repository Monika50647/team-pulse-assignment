"use client"

import { Provider } from "react-redux"
import { type ReactNode, useEffect } from "react"
import { store } from "./store"
import { checkInactivityAndReset, fetchMembers } from "./slices/membersSlice"

function InactivityWatcher() {
  useEffect(() => {
    // initial load
    store.dispatch(fetchMembers() as any)

    const interval = setInterval(() => {
      store.dispatch(
        checkInactivityAndReset({
          now: Date.now(),
          timeoutMs: 10 * 60 * 1000, // 10 minutes
        }),
      )
    }, 60 * 1000)

    return () => clearInterval(interval)
  }, [])
  return null
}

export function ReduxProvider({ children }: { children: ReactNode }) {
  return (
    <Provider store={store}>
      <InactivityWatcher />
      {children}
    </Provider>
  )
}
