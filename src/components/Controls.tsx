import { ChevronLeft, ChevronRight } from "lucide-react";
import { pages } from "../navigation";

type ControlsProps = {
  currentPath: string;
  onNavigate: (path: string) => void;
};

export function Controls({ currentPath, onNavigate }: ControlsProps) {
  const currentIndex = pages.findIndex((page) => page.path === currentPath);
  const previousPage = currentIndex > 0 ? pages[currentIndex - 1] : undefined;
  const nextPage =
    currentIndex >= 0 && currentIndex < pages.length - 1
      ? pages[currentIndex + 1]
      : undefined;

  return (
    <nav className="page-controls" aria-label="Page navigation">
      {previousPage ? (
        <a
          className="page-control"
          href={previousPage.path}
          onClick={(event) => {
            event.preventDefault();
            onNavigate(previousPage.path);
          }}
        >
          <ChevronLeft aria-hidden="true" size={18} />
          <span>
            <small>Previous</small>
            {previousPage.label}
          </span>
        </a>
      ) : (
        <span className="page-control is-disabled" aria-disabled="true">
          <ChevronLeft aria-hidden="true" size={18} />
          <span>
            <small>Previous</small>
            Previous page
          </span>
        </span>
      )}
      {nextPage ? (
        <a
          className="page-control is-next"
          href={nextPage.path}
          onClick={(event) => {
            event.preventDefault();
            onNavigate(nextPage.path);
          }}
        >
          <span>
            <small>Next</small>
            {nextPage.label}
          </span>
          <ChevronRight aria-hidden="true" size={18} />
        </a>
      ) : (
        <span className="page-control is-next is-disabled" aria-disabled="true">
          <span>
            <small>Next</small>
            Next page
          </span>
          <ChevronRight aria-hidden="true" size={18} />
        </span>
      )}
    </nav>
  );
}
