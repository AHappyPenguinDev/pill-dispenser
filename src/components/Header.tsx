import type { ThemeChoice } from "../types";
import ThemeToggle from "./ThemeToggle";

interface HeaderDependencies {
    now: Date;
    theme: ThemeChoice;
    onThemeChange: (theme: ThemeChoice) => void;
}
export default function Header({now, theme, onThemeChange }: HeaderDependencies) {
    return (
        <header className="top">
            <div className="title">
                <h1>Pill Dispenser</h1>
                <p>Program when you would like your pills to be dispensed, like an alarm!</p>
            </div>
            <h1>System time</h1>
            <ThemeToggle theme={theme} onChange={onThemeChange}/>
        </header>
    )
}
