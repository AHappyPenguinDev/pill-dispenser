// 
// -- Defines and exports custom types in the application 
// 

// Used for tracking what days alarm is active
// Sunday = 0
export type DayIndex = 0 | 1 | 2 | 3 | 4 | 5 | 6;
 
// Choices of themes
export type ThemeChoice = 'light' | 'system' | 'dark';

export interface Alarm {
    id: string;
    time: string;
    days: DayIndex[];
    enabled: boolean;
}

export interface Dispenser {
    id: string;
    name: string;
    enabled: boolean;
    alarms: Alarm[];
}

export interface LogEntry {
    id: string;
    at: number;
    name: string;
    detail: string;
}
 
