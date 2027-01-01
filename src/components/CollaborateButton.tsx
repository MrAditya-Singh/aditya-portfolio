import { site } from "@/data/site";

export default function CollaborateButton() {
  return (
    <a
      className="collaborate-button"
      data-thread-target
      href={site.github}
      target="_blank"
      rel="noopener noreferrer"
    >
      let&apos;s collaborate
    </a>
  );
}
