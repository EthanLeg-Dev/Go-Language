import { useState, useEffect } from "react";
import { useLocation } from "react-router";
import PrimaryButton from "./primaryButton";

type Theme = "light" | "dark";

const pageTitles: Record<string, string> = {
    "/": "Homepage",
    "/languages": "Languages"
};

function Header() {
    const location = useLocation();
    const title = pageTitles[location.pathname] ?? "Unknown page";

    const [theme, setTheme] = useState<Theme>(() => {
        const savedTheme = localStorage.getItem("theme");

        return savedTheme === "light" ? "light" : "dark";
    });

    function toggleTheme() {
        setTheme(prev =>
            prev === "light" ? "dark" : "light"
        );
    }

    useEffect(() => {
        document.documentElement.dataset.theme = theme;

        localStorage.setItem("theme", theme);
    }, [theme]);

    return (
        <nav className="flex sm:flex-row flex-col gap-2 justify-between items-center w-full px-10 py-2 mt-2">
            <div>
                <h1 className="font-medium">
                    <span>Go</span>
                    <span className="font-black">-</span>
                    <span className="text-primary">Language</span>
                </h1>
            </div>

            <h2 className="px-3 py-1 font-medium bg-surface border border-border rounded-lg">{title}</h2>

            <div className="flex justify-center items-center">
                <button onClick={toggleTheme} className="px-3 py-2 m-1 font-medium border border-border rounded-lg">
                    {theme === "light" ? "Dark mode" : "Light mode"}
                </button>
                <PrimaryButton text="Homepage" linkto="/" />
                <PrimaryButton text="Languages" linkto="/languages" />
            </div>
        </nav>
    )
}

export default Header;