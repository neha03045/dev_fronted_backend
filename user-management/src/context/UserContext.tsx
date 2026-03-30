"use client";
import React, {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import { User, UserFormValues } from "../types/user";
import { INITIAL_USERS } from "@/constants/usersdata";

interface UserContextValue {
  users: User[];
  addUser: (values: UserFormValues) => void;
  updateUser: (id: number, values: UserFormValues) => void;
}

const UserContext = createContext<UserContextValue | undefined>(undefined);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  const addUser = useCallback((values: UserFormValues) => {
    setUsers((prev) => {
      const nextId = prev.length > 0 ? Math.max(...prev.map((u) => u.id)) + 1 : 1;
      return [...prev, { id: nextId, ...values }];
    });
  }, []);

  const updateUser = useCallback((id: number, values: UserFormValues) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, ...values } : u))
    );
  }, []);

  return (
    <UserContext.Provider value={{ users, addUser, updateUser }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUsers = (): UserContextValue => {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error("useUsers must be used inside <UserProvider>");
  return ctx;
};