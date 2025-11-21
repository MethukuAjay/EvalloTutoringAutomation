import { ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { useApp } from "@/lib/store";
import { Redirect } from "wouter";

export function Layout({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useApp();

  if (!isAuthenticated) {
    return <Redirect to="/login" />;
  }

  return (
    <div className="flex h-screen w-full bg-background overflow-hidden">
      <Sidebar />
      <main className="flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-6xl mx-auto">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
