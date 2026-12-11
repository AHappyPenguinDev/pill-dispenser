import { useCallback, useEffect, useState } from "react";
import type { Dispenser } from "../types";
import { getDispensers, saveDispensers } from "../utils/localStorage";
import { defaultDispensers } from "../utils/schedule";

export function useDispensers() {
    const [dispensers, setDispensers] = useState<Dispenser[]>(() => getDispensers() ?? defaultDispensers());

    useEffect(() => {
        saveDispensers(dispensers);
    }, [dispensers]);

    function updateDispenser(id: string, fn: (d: Dispenser) => Dispenser) {
        // Only updates dispenser with specified id
        setDispensers((dispensers) => dispensers.map((d) => d.id === id ? fn(d) : d) )
    } 

    return {dispensers, updateDispenser};
}
