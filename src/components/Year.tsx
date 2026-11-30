"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

export default function Year() {
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(), // in the browser
    () => 2026, // while Next.js prerenders (fallback)
  );

  return <>{year}</>;
}
