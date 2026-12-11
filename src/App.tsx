import Header from "./components/Header";
import ThemeToggle from "./components/ThemeToggle";
import { useDispensePill } from "./hooks/useDispensePill";
import { useDispensers } from "./hooks/useDispensers";
import { useScheduler } from "./hooks/useScheduler";
import { useTheme } from "./hooks/useTheme";
import "./styles/App.css";

function App() {
    const {dispensers, updateDispenser} = useDispensers();
    const {theme, setTheme} = useTheme();
    const {dispenseLog, dispensePill} = useDispensePill();
    const now = useScheduler(dispensers, dispensePill);
    return (
        <>
            <Header now={now} theme={theme} onThemeChange={setTheme} />
            <section>
                <h1 style={{ fontWeight: 100 }}>Pill </h1>
                <h1 style={{ fontWeight: 200 }}>Pill Dispenser</h1>
                <h1 style={{ fontWeight: 300 }}>Pill Dispenser</h1>
                <h1>Pill Dispenser</h1>
                <h1 style={{ fontWeight: 500 }}>Pill Dispenser</h1>
                <h1 style={{ fontWeight: 600 }}>Pill Dispenser</h1>
                <h1 style={{ fontWeight: 700 }}>Pill Dispenser</h1>
            </section>
            <footer></footer>
        </>
    );
}

export default App;
