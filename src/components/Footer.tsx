import { site } from "@/data/site";

type FooterProps = {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

export default function Footer({ page, totalPages, onPageChange }: FooterProps) {
  return (
    <footer className="deck-footer">
      <div className="deck-copyright">
        <b>
          {site.brand}
          <span>.</span>
        </b>
        <span>
          © {new Date().getFullYear()} {site.name} · {site.role}
        </span>
      </div>
      <div className="deck-page-controls" aria-label="Section navigation">
        <button
          type="button"
          aria-label="Previous section"
          disabled={page === 0}
          onClick={() => onPageChange(Math.max(0, page - 1))}
        >
          ←
        </button>
        <span aria-live="polite">
          {String(page + 1).padStart(2, "0")} / {String(totalPages).padStart(2, "0")}
        </span>
        <button
          type="button"
          aria-label="Next section"
          disabled={page >= totalPages - 1}
          onClick={() => onPageChange(Math.min(totalPages - 1, page + 1))}
        >
          →
        </button>
      </div>
    </footer>
  );
}
