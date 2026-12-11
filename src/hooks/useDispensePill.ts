// Dispense pill,
// log that it was dispensed in localStorage and
// return updated log

import { useState } from "react";
import type { LogEntry } from "../types";
import { getLogEntries } from "../utils/localStorage";

export function useDispensePill(time: Date) : {logEntries: LogEntry[], dispensePill: (id: string) => boolean} {
    // TODO [] does not return empty fields, change later
    const [logEntries, setLogs] = useState<LogEntry[]>(() => getLogEntries() ?? []); 
    
    // Takes id of dispenser and returns if worked or not to put in log 
    function dispensePill(id: string) : boolean {
        console.log("Pill dispensed");
        return true;
    }
    
    return {logEntries, dispensePill};
}
