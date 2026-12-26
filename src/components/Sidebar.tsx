import { X } from "lucide-react";
import { pages } from "../navigation";

type SidebarProps = {
  currentPage: string;
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (path: string) => void;
};

export function Sidebar({
  currentPage,
  isOpen,
  onClose,
  onNavigate,
}: SidebarProps) {
  return (
    <aside
      className={`sidebar${isOpen ? " is-open" : " is-hidden"}`}
      id="page-sidebar"
    >
      <div className="sidebar-header">
        <button
          className="icon-button sidebar-close"
          type="button"
          onClick={onClose}
          aria-label="Close pages menu"
        >
          <X aria-hidden="true" size={20} />
        </button>
        <span className="sidebar-heading">Pages</span>
      </div>
      <nav className="sidebar-nav" aria-label="Main navigation">
        {pages.map((page) => (
          <a
            className={`sidebar-link${currentPage === page.label ? " is-active" : ""}`}
            href={page.path}
            aria-current={currentPage === page.label ? "page" : undefined}
            onClick={(event) => {
              event.preventDefault();
              onNavigate(page.path);
            }}
            key={page.path}
          >
            {page.label}
          </a>
        ))}
      </nav>
    </aside>
  );
}
