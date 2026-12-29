import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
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
  const sidebarRef = useRef<HTMLElement>(null);
  const previousOpen = useRef<boolean | null>(null);

  useGSAP(
    () => {
      const sidebar = sidebarRef.current;
      if (!sidebar) return;

      const wasOpen = previousOpen.current;
      const xPercent = isOpen ? 0 : -100;
      const autoAlpha = isOpen ? 1 : 0;
      if (wasOpen === null || wasOpen === isOpen) {
        gsap.set(sidebar, { xPercent, autoAlpha });
        previousOpen.current = isOpen;
        return;
      }

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const animation = gsap.fromTo(
        sidebar,
        {
          xPercent: wasOpen ? 0 : -100,
          autoAlpha: wasOpen ? 1 : 0,
        },
        {
          xPercent,
          autoAlpha,
          duration: reducedMotion ? 0 : 0.38,
          ease: reducedMotion ? "none" : "power3.inOut",
          overwrite: "auto",
        },
      );
      previousOpen.current = isOpen;

      return () => animation.kill();
    },
    { dependencies: [isOpen], scope: sidebarRef, revertOnUpdate: true },
  );

  return (
    <aside
      className={`sidebar${isOpen ? " is-open" : " is-hidden"}`}
      id="page-sidebar"
      ref={sidebarRef}
      aria-hidden={!isOpen}
      inert={!isOpen}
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
