import { useState } from "react";
import type { Dispenser, LogEntry } from "../types";

// Returns current time used to draw live clock and
// calls onDispense every time an alarm is triggered
export function useScheduler(dispensers : Dispenser[], onDispense : (entry : LogEntry) => void) : Date {
   const [now, setNow] = useState(() => new Date());
   return now;
}
