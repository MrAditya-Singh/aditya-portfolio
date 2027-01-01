type SlideControlsProps = {
  page: number;
  totalPages: number;
  label: string;
  onPageChange: (page: number) => void;
};

export default function SlideControls({
  page,
  totalPages,
  label,
  onPageChange,
}: SlideControlsProps) {
  return (
    <div className="slide-controls">
      <span className="mono" aria-live="polite">
        {String(page + 1).padStart(2, "0")} / {String(totalPages).padStart(2, "0")}
      </span>
      <button
        type="button"
        aria-label={`Previous ${label} page`}
        disabled={page === 0}
        onClick={() => onPageChange(Math.max(0, page - 1))}
      >
        ←
      </button>
      <button
        type="button"
        aria-label={`Next ${label} page`}
        disabled={page >= totalPages - 1}
        onClick={() => onPageChange(Math.min(totalPages - 1, page + 1))}
      >
        →
      </button>
    </div>
  );
}
