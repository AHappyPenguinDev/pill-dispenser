import type { ThemeChoice } from "../types";

interface ThemeToggleDependencies {
    theme: ThemeChoice;
    onChange: (theme: ThemeChoice) => void;
}

export default function ThemeToggle({theme, onChange}: ThemeToggleDependencies) {
    const options: [ThemeChoice, string][] = [
        ["light", "Light"],
        ["system", "Auto"],
        ["dark", "Dark"],
    ];
    return (
        <div>
            {options.map(([value, label]) => (
                <button
                    key={value}
                    type="button"
                    aria-pressed={theme === value}
                    onClick={() => onChange(value)}
                >
                    {label}
                </button>
            ))}
            <h1>{theme}</h1>
        </div>
    );
}
