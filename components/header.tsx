import { useEffect, useMemo, useState, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "@/src/redux/store";
import { switchRole, setUser } from "@/src/redux/slices/roleSlice";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Header() {
  const dispatch = useDispatch();
  const role = useSelector((s: RootState) => s.role.currentRole);
  const currentUserId = useSelector((s: RootState) => s.role.currentUserId);
  const members = useSelector((s: RootState) => s.members.members);

  // Initialize current user once members loaded
  useEffect(() => {
    if (!currentUserId && members.length > 0) {
      dispatch(setUser(members[0].id));
    }
  }, [currentUserId, members, dispatch]);

  // Dark mode state and toggle with localStorage sync
  const [dark, setDark] = useState(() => localStorage.getItem("tp-dark") === "1");
  
  useEffect(() => {
    const root = document.documentElement;
    if (dark) root.classList.add("dark");
    else root.classList.remove("dark");
    localStorage.setItem("tp-dark", dark ? "1" : "0");
  }, [dark]);

  // Memoized callbacks for dispatching actions
  const onSwitchRole = useCallback(
    (newRole: "lead" | "member") => {
      dispatch(switchRole(newRole));
    },
    [dispatch]
  );

  const onUserChange = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) => {
      dispatch(setUser(e.target.value));
    },
    [dispatch]
  );

  const currentUserName = useMemo(() => {
    const u = members.find((m) => m.id === currentUserId);
    return u?.name ?? "Select User";
  }, [members, currentUserId]);

  return (
    <Card className="mb-4">
      <CardContent className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between p-4">
        <div>
          <h1 className="text-xl font-semibold text-pretty">Team Pulse Dashboard</h1>
          <p className="text-sm text-muted-foreground">Monitor productivity and manage tasks</p>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex rounded-md border overflow-hidden">
            <Button
              aria-pressed={role === "lead"}
              variant={role === "lead" ? "default" : "ghost"}
              className="rounded-none"
              onClick={() => onSwitchRole("lead")}
              aria-label="Switch to Team Lead role"
            >
              Team Lead
            </Button>
            <Button
              aria-pressed={role === "member"}
              variant={role === "member" ? "default" : "ghost"}
              className="rounded-none"
              onClick={() => onSwitchRole("member")}
              aria-label="Switch to Team Member role"
            >
              Team Member
            </Button>
          </div>

          {role === "member" && (
            <label htmlFor="user-select" className="sr-only">
              Select User
            </label>
          )}

          {role === "member" && (
            <select
              id="user-select"
              className="h-9 rounded-md border bg-background px-3 text-sm"
              value={currentUserId ?? ""}
              onChange={onUserChange}
              aria-label="Select current team user"
            >
              <option value="" disabled>
                Select user
              </option>
              {members.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name}
                </option>
              ))}
            </select>
          )}

          <Button variant="outline" onClick={() => setDark((d) => !d)} aria-label="Toggle dark mode">
            {dark ? "Light Mode" : "Dark Mode"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
