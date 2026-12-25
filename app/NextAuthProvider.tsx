"use client";

import { SessionProvider } from "next-auth/react";

// https://stackoverflow.com/a/76439196
type Props = {
  children?: React.ReactNode;
};

export const NextAuthProvider = ({ children }: Props) => {
  return <SessionProvider>{children}</SessionProvider>;
};
