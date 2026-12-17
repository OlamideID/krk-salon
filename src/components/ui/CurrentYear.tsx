"use client";

import { useEffect, useState } from "react";

/** Server renders the build year; the client corrects it after mount (brief §6.4 data-current-year). */
export default function CurrentYear({ initial }: { initial: number }) {
  const [year, setYear] = useState(initial);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <>{year}</>;
}
