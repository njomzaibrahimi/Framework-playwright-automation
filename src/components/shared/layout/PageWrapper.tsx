import { PropsWithChildren } from "react";

import { AuthContext } from "@/data/auth/auth.context";

import { LoadingState } from "./LoadingState";
import { Navbar } from "./navbar/Navbar";

export const PageWrapper = ({ children }: PropsWithChildren) => {
  const { isInitializing } = AuthContext.useAuth();

  if (isInitializing) {
    return <LoadingState />;
  }

  return (
    <div className="min-h-screen bg-elevation-background">
      <Navbar />
      <main>{children}</main>
    </div>
  );
};
