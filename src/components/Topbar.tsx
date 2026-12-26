import { Menu, Moon, Search, Sun } from "lucide-react";

type TopbarProps = {
  theme: "light" | "dark";
  sidebarVisible: boolean;
  onToggleTheme: () => void;
  onToggleSidebar: () => void;
  onNavigate: (path: string) => void;
};

export function Topbar({
  theme,
  sidebarVisible,
  onToggleTheme,
  onToggleSidebar,
  onNavigate,
}: TopbarProps) {
  const nextTheme = theme === "dark" ? "light" : "dark";

  return (
    <header className="topbar">
      <a
        className="topbar-brand"
        href="/"
        aria-label="Infinity Exosuit home"
        onClick={(event) => {
          event.preventDefault();
          onNavigate("/");
        }}
      >
        Infinity Exosuit
      </a>
      <label className="search-field">
        <Search aria-hidden="true" size={18} />
        <input type="search" placeholder="Search" aria-label="Search" />
      </label>
      <button
        className="icon-button"
        type="button"
        onClick={onToggleSidebar}
        aria-label={sidebarVisible ? "Hide pages menu" : "Show pages menu"}
        aria-expanded={sidebarVisible}
        aria-controls="page-sidebar"
        title={`${sidebarVisible ? "Hide" : "Show"} pages menu (Ctrl+B)`}
      >
        <Menu aria-hidden="true" size={20} />
      </button>
      <button
        className="icon-button"
        type="button"
        onClick={onToggleTheme}
        aria-label={`Switch to ${nextTheme} mode`}
        title={`Switch to ${nextTheme} mode`}
      >
        {theme === "dark" ? (
          <Sun aria-hidden="true" size={19} />
        ) : (
          <Moon aria-hidden="true" size={19} />
        )}
      </button>
    </header>
  );
}
