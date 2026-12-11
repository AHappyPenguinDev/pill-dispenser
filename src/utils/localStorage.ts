import { DISPENSER_KEY, LOG_KEY, THEME_KEY } from "../constants";
import type { Dispenser, LogEntry, ThemeChoice } from "../types";
// 
// -- Fetches data from browser localStorage
// 

// You can specify multiple return types in Typescript
// (really cool!!!!!!!!!!!!!!!!!)
export function getDispensers() : Dispenser[] | null {
    try {
        // Get raw json (not object) from localstorage
        const raw = localStorage.getItem(DISPENSER_KEY) 
        if(raw) {
            // ****
            // have to convert back to object from text before using
            const parsed = JSON.parse(raw) as {dispensers : Dispenser[]};
            
            if(parsed && Array.isArray(parsed.dispensers)) 
                return parsed.dispensers;
        }
    } catch (error) {
       console.log('Error reading dispenser from localStorage ', error);
    }
    
    return null;
}

export function saveDispensers(dispensers : Dispenser[]) : void {
   try {
       // Convert back to json text from json object and save into localstorage
        localStorage.setItem(DISPENSER_KEY, JSON.stringify({dispensers})); 
   } catch (error) {
       console.log('Error saving dispenser in localStorage ', error);
   } 
}

export function getLogEntries(): LogEntry[] | null{
    try {
        const raw = localStorage.getItem(LOG_KEY);
        if(raw) {
            const parsed = JSON.parse(raw) as {logs : LogEntry[]};
            
            if(parsed && Array.isArray(parsed.logs)) 
                return parsed.logs;
        }
    } catch (error) {
       console.log('Error reading log from localStorage ', error);
    }

    // Return empty log
    return null;
}

export function getTheme(): ThemeChoice {
    try {
        const theme = localStorage.getItem(THEME_KEY);
        if(theme == 'light' || theme == 'dark')
            return theme;
    } catch(error){
       console.log('Error reading theme from localStorage ', error);
    }
     
    // Default to systems theme if light or dark are not selected
    // explicitly
    return 'system';
}

export function saveTheme(theme: ThemeChoice): void {
    try {
        localStorage.setItem(THEME_KEY, theme);
    } catch(error) {
       console.log('Error saving theme in localStorage ', error);
    }
}
