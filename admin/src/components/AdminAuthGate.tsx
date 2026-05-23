"use client";

import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { readAdminToken } from "@/utils/adminSession";

type Props = {
  children: ReactNode;
};

export function AdminAuthGate({ children }: Props) {
  const pathname = usePathname();
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const token = readAdminToken();

    if (!token && pathname !== "/login") {
      router.replace("/login");
    }

    if (token && pathname === "/login") {
      router.replace("/");
    }

    setReady(true);
  }, [pathname, router]);

  if (!ready) {
    return null;
  }

  return <>{children}</>;
}

