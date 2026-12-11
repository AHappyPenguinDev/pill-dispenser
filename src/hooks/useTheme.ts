import { useEffect, useState } from "react";
import type { ThemeChoice } from "../types";
import {getTheme, saveTheme} from "../utils/localStorage";

export function useTheme() {
    // Keep track of state of current theme 
    // Automatically updates refreshes if state changes
    // Initialize theme with getTheme from localStorage memory
    
    // useState returns a tuple containing the current value
    // and a function to set the value
    const [theme, setTheme] = useState<ThemeChoice>(getTheme);

    // This hook is used to synchronize a component with an 
    // external system (not managed by react)
    // takes setup function and optional dependencies ([theme])
    useEffect(() => {
        const root = document.documentElement;
        // An attribute in css selects elements
        // with a specified attribute
         
        // Remove attribute from root in css
        if(theme === 'system') 
            root.removeAttribute('data-theme');
        else 
            root.setAttribute('data-theme', theme);
        
        // Persists theme choice to localStorage
        saveTheme(theme)
    }, [theme])

    return {theme, setTheme};
}
