import { useEffect, useState } from "react";
import { About } from "./pages/About";
import { Engage } from "./pages/Engage";
import { Overview } from "./pages/Overview";
import { Track } from "./pages/Track";
import { Controls } from "./components/Controls";
import { Sidebar } from "./components/Sidebar";
import { Topbar } from "./components/Topbar";
import { pages } from "./navigation";
import "./index.css";

export function App() {
  const isMobile = () => window.matchMedia("(max-width: 700px)").matches;
  const [systemTheme, setSystemTheme] = useState<"light" | "dark">(() =>
    window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light",
  );
  const [themeOverride, setThemeOverride] = useState<"light" | "dark" | null>(
    null,
  );
  const [currentPath, setCurrentPath] = useState(
    window.location.pathname.replace(/\/+$/, "") || "/",
  );
  const [sidebarVisible, setSidebarVisible] = useState(() => !isMobile());
  const theme = themeOverride ?? systemTheme;
  const currentPage =
    pages.find((page) => page.path === currentPath)?.label ?? "Overview";
  const Page = {
    About,
    Engage,
    Overview,
    Track,
  }[currentPage];

  const navigate = (path: string) => {
    if (path !== currentPath) {
      window.history.pushState(null, "", path);
      setCurrentPath(path);
    }
    if (isMobile()) setSidebarVisible(false);
  };

  useEffect(() => {
    const colorScheme = window.matchMedia("(prefers-color-scheme: dark)");
    const updateSystemTheme = (event: MediaQueryListEvent) => {
      setSystemTheme(event.matches ? "dark" : "light");
    };

    colorScheme.addEventListener("change", updateSystemTheme);
    return () => colorScheme.removeEventListener("change", updateSystemTheme);
  }, []);

  useEffect(() => {
    if (themeOverride) {
      document.documentElement.dataset.theme = themeOverride;
    } else {
      delete document.documentElement.dataset.theme;
    }
  }, [themeOverride]);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname.replace(/\/+$/, "") || "/");
      if (isMobile()) setSidebarVisible(false);
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    const isEditable = (target: EventTarget | null) =>
      target instanceof HTMLElement &&
      (target.isContentEditable || target.matches("input, textarea, select"));

    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "b") {
        event.preventDefault();
        setSidebarVisible((visible) => !visible);
        return;
      }

      if (
        event.ctrlKey ||
        event.metaKey ||
        event.altKey ||
        isEditable(event.target)
      ) {
        return;
      }

      if (event.key.toLowerCase() === "d") {
        event.preventDefault();
        setThemeOverride(theme === "dark" ? "light" : "dark");
        return;
      }

      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        event.preventDefault();
        const pageIndex = pages.findIndex((page) => page.path === currentPath);
        const step = event.key === "ArrowRight" ? 1 : -1;
        const nextIndex = (pageIndex + step + pages.length) % pages.length;
        const nextPage = pages.find((_, index) => index === nextIndex);
        if (nextPage) navigate(nextPage.path);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentPath, theme]);

  return (
    <div className={`app-shell${sidebarVisible ? "" : " sidebar-hidden"}`}>
      <Sidebar
        currentPage={currentPage}
        isOpen={sidebarVisible}
        onClose={() => setSidebarVisible(false)}
        onNavigate={navigate}
      />
      <div className="workspace">
        <Topbar
          theme={theme}
          onToggleTheme={() =>
            setThemeOverride(theme === "dark" ? "light" : "dark")
          }
          onToggleSidebar={() => setSidebarVisible((visible) => !visible)}
          sidebarVisible={sidebarVisible}
          onNavigate={navigate}
        />
        <main className="page-content">
          <Page />
          <Controls currentPath={currentPath} onNavigate={navigate} />
        </main>
      </div>
    </div>
  );
}

export default App;
