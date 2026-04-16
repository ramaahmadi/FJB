"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { User, AuthState } from "@/types/user";

interface AuthStore extends AuthState {
  users: User[];
  addUser: (user: User) => void;
  deleteUser: (id: string) => void;
  getAllUsers: () => User[];
}

// Initialize with admin account
const initialAdmin: User = {
  id: "admin",
  name: "Admin",
  phone: "admin",
  password: "admin123",
  role: "admin",
  createdAt: new Date(),
};

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      users: [initialAdmin],

      login: (phone: string, password: string) => {
        const users = get().users;
        const user = users.find((u) => u.phone === phone && u.password === password);
        if (user) {
          set({ user, isAuthenticated: true });
          return true;
        }
        return false;
      },

      register: (name: string, phone: string, password: string) => {
        const users = get().users;
        const existingUser = users.find((u) => u.phone === phone);
        if (existingUser) {
          return false;
        }
        const newUser: User = {
          id: Date.now().toString(),
          name,
          phone,
          password,
          role: "user",
          createdAt: new Date(),
        };
        set({ users: [...users, newUser] });
        return true;
      },

      logout: () => {
        set({ user: null, isAuthenticated: false });
      },

      addUser: (user: User) => {
        set((state) => ({ users: [...state.users, user] }));
      },

      deleteUser: (id: string) => {
        set((state) => ({ users: state.users.filter((u) => u.id !== id) }));
      },

      getAllUsers: () => {
        return get().users;
      },
    }),
    {
      name: "auth-storage",
    }
  )
);
