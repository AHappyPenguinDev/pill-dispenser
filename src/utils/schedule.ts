import { EVERYDAY, WEEKDAYS } from "../constants";

export function defaultDispensers() {
    return [
        {
            id: "d1",
            name: "Dispenser 1",
            enabled: true,
            alarms: [
                // Alarms should have random uuid as they can be deleted and recreated
                // [...array] (spread operator) unpacks the elements of an array into another
                { id: crypto.randomUUID(), time: "08:00", days: [...WEEKDAYS], enabled: true },
            ],
        },
        {
            id: "d2",
            name: "Dispenser 2",
            enabled: true,
            alarms: [
                { id: crypto.randomUUID(), time: "21:00", days: [...EVERYDAY], enabled: true },
            ],
        },
    ];
}
