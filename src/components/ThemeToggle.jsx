import React, { useState, useEffect } from "react";
import darkIcon from "../assets/icons/dark.svg";
import lightIcon from "../assets/icons/light.svg";

const ThemeToggle = () => {
    const [theme, setTheme] = useState(() => {
        if (typeof window !== "undefined") {
            return localStorage.getItem("theme") || "dark";
        }
        return "dark";
    });

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme);
        localStorage.setItem("theme", theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
    };

    return (
        <button
            onClick={toggleTheme}
            className="theme-toggle"
            aria-label="Toggle theme"
            style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "8px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "var(--text-primary)",
                fontSize: "1.2rem",
                borderRadius: "8px",
                transition: "background-color 0.2s",
            }}
            onMouseOver={(e) =>
                (e.currentTarget.style.backgroundColor = "var(--border-color)")
            }
            onMouseOut={(e) =>
                (e.currentTarget.style.backgroundColor = "transparent")
            }
        >
            <img
                src={theme === "light" ? darkIcon : lightIcon}
                alt=""
                style={{
                    width: "20px",
                    height: "20px",
                    filter: "var(--icon-filter)",
                }}
            />
        </button>
    );
};

export default ThemeToggle;
