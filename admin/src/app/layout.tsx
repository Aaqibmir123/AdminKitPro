import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { AdminAuthGate } from "@/components/AdminAuthGate";
import { ThemeProvider } from "@/components/ThemeProvider";

export const metadata: Metadata = {
  title: "AdminKit Pro",
  description: "Premium SaaS admin dashboard UI built from the kit.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <AdminAuthGate>{children}</AdminAuthGate>
        </ThemeProvider>
      </body>
    </html>
  );
}
