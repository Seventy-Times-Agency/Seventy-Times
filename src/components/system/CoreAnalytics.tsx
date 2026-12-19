"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { queueCoreEvent } from "@/lib/coreBeacon";

/** Sends a `pageview` to the core's «Сайт» tab on every route change. */
export default function CoreAnalytics() {
  const pathname = usePathname();
  useEffect(() => {
    if (pathname) queueCoreEvent("pageview");
  }, [pathname]);
  return null;
}
