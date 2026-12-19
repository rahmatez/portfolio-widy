import { useState } from "react";
import { MdDarkMode, MdLightMode } from "react-icons/md";
import "./styles/ThemeToggle.css";

type Theme = "light" | "dark";

const THEME_COLORS: Record<Theme, string> = {
  light: "#ece7e1",
  dark: "#1a0a07",
};

const readTheme = (): Theme =>
  typeof document !== "undefined" &&
  document.documentElement.dataset.theme === "dark"
    ? "dark"
    : "light";

const ThemeToggle = () => {
  const [theme, setTheme] = useState<Theme>(readTheme);
  const nextTheme: Theme = theme === "dark" ? "light" : "dark";

  const toggleTheme = () => {
    if (nextTheme === "dark") {
      document.documentElement.dataset.theme = "dark";
    } else {
      delete document.documentElement.dataset.theme;
    }
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", THEME_COLORS[nextTheme]);
    try {
      localStorage.setItem("theme", nextTheme);
    } catch {
      // Storage can be blocked; the theme still applies for this visit.
    }
    setTheme(nextTheme);
  };

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={`Switch to ${nextTheme} theme`}
      title={`Switch to ${nextTheme} theme`}
      data-cursor="disable"
    >
      {theme === "dark" ? <MdLightMode /> : <MdDarkMode />}
    </button>
  );
};

export default ThemeToggle;
