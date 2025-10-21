"use client";

import React, { createContext, useContext, ReactNode } from "react";
import { useUser } from "@clerk/nextjs";

type UserContextValue = {
  isSignedIn: boolean;
  user?: ReturnType<typeof useUser>["user"];
};

const UserContext = createContext<UserContextValue>({ isSignedIn: false });

export function UserProvider({ children }: { children: ReactNode }) {
  const { isSignedIn, user } = useUser();
  return (
    <UserContext.Provider value={{ isSignedIn, user: user ?? undefined }}>
      {children}
    </UserContext.Provider>
  );
}

export const useUserContext = () => useContext(UserContext);
