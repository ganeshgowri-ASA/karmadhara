"use client";

import { demoCredentials } from "@/config/portal-config";

export interface User {
  username: string;
  displayName: string;
}

const DEMO_USERS: Record<string, { password: string; displayName: string }> = {
  [demoCredentials.username]: {
    password: demoCredentials.password,
    displayName: demoCredentials.displayName,
  },
};

export function login(username: string, password: string): User | null {
  const user = DEMO_USERS[username];
  if (user && user.password === password) {
    const u: User = { username, displayName: user.displayName };
    if (typeof window !== "undefined") {
      localStorage.setItem("karmadhara_user", JSON.stringify(u));
    }
    return u;
  }
  return null;
}

export function logout() {
  if (typeof window !== "undefined") {
    localStorage.removeItem("karmadhara_user");
  }
}

export function getUser(): User | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem("karmadhara_user");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function isAuthenticated(): boolean {
  return getUser() !== null;
}
