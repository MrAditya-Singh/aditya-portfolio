"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Reveal from "./Reveal";
import SlideControls from "./SlideControls";

const categories = [
  "All",
  "Awards & Recognition",
  "Global & National Competitions",
  "Leadership & Impact",
  "Performance Highlights",
] as const;
type CategoryFilter = (typeof categories)[number];
type Category = Exclude<CategoryFilter, "All">;
const categoryLabels: Record<CategoryFilter, string> = {
  All: "All",
  "Awards & Recognition": "Awards",
  "Global & National Competitions": "Competitions",
  "Leadership & Impact": "Leadership",
  "Performance Highlights": "Highlights",
};
type Source = {
  label: string;
  href: string;
};

type Milestone = {
  id: string;
  year: "2025" | "2026";
  sortDate?: string;
  category: Category;
  date: string;
  title: string;
  subtitle: string;
  description: string;
  resultSummary: string;
  verification: "partial" | "conflicting" | "unverified";
  verificationLabel?: string;
  verificationNote?: string;
  reportedOutcome: string;
  resultAnnouncement?: string;
  eventDateDetail?: string;
  eventContext?: string;
  projectName?: string;
  projectDescription?: string;
  sources: Source[];
  image?: {
    src: string;
    alt: string;
    href: string;
  };
};

const milestones: Milestone[] = [
  {
    id: "ai-club-head",
    year: "2025",
    sortDate: "2025-09-01",
    category: "Leadership & Impact",
    date: "Sep 2025 – 2026 · reported",
    title: "Head of AI Club",
    subtitle: "Galgotias Tech Council · campus leadership",
    description: "Led AI learning and technical activities for the campus community.",
    resultSummary: "400+ members · 50%+ engagement reported",
    verification: "partial",
    reportedOutcome: "Head of AI Club from September 2025 through 2026; led 400+ members and maintained 50%+ engagement.",
    eventDateDetail: "September 2025 – 2026 (reported; exact end month unspecified).",
    image: {
      src: "/achievements/ai-club-induction-2025.jpg",
      alt: "Galgotias Tech Council members gathered at Induction 2025",
      href: "https://lnkd.in/p/gQ9VaiDG",
    },
    sources: [
      { label: "Public profile · role and member count", href: "https://www.kolabtree.com/find-an-expert/aditya-s.157222" },
      { label: "Galgotias Tech Council · 2025–26 club-head announcement", href: "https://www.linkedin.com/feed/update/urn:li:share:7370362012150915072/" },
      {
        label: "LinkedIn · 2025 induction image (provided)",
        href: "https://www.linkedin.com/feed/update/urn:li:activity:7442613955778445313/",
      },
    ],
  },
  {
    id: "healthnexus-genai",
    year: "2026",
    sortDate: "2026-02-09",
    category: "Awards & Recognition",
    date: "9–10 Feb 2026",
    title: "GenAI Hackathon · HealthNexus",
    subtitle: "TheSmartBridge & Google Cloud · Healthcare AI",
    description: "Built an AI-powered healthcare solution with HealthNexus.",
    resultSummary: "1st Runner-Up · self-reported",
    verification: "partial",
    reportedOutcome: "1st Runner-Up with HealthNexus · Team Power Rangers.",
    eventDateDetail: "9–10 February 2026",
    projectName: "HealthNexus",
    projectDescription:
      "GenAI healthcare platform for clinical-data interpretation, medication safety, and patient–doctor collaboration.",
    image: {
      src: "/achievements/genai-hackathon-healthnexus.jpg",
      alt: "Power Rangers celebrating their HealthNexus GenAI Hackathon result",
      href: "https://lnkd.in/p/g9GYXEzX",
    },
    sources: [
      {
        label: "LinkedIn post · 1st Runner-Up announcement",
        href: "https://www.linkedin.com/posts/mradityasingh_ai-winner-ugcPost-7427981002779582465-g8S8/",
      },
    ],
  },
  {
    id: "india-innovates-2026",
    year: "2026",
    sortDate: "2026-03-28",
    category: "Awards & Recognition",
    date: "28 Mar 2026",
    title: "India Innovates 2026",
    subtitle: "Bharat Mandapam, New Delhi · AgriTech",
    description: "Presented an agriculture-focused solution at the national finale.",
    resultSummary: "Rank 70 · self-reported",
    verification: "partial",
    reportedOutcome: "Rank 70 among 12,000 teams.",
    eventDateDetail: "28 March 2026 · Bharat Mandapam, New Delhi",
    image: {
      src: "/achievements/india-innovates-2026.jpg",
      alt: "Attendees beneath the India Innovates 2026 event entrance",
      href: "https://drive.google.com/drive/folders/1-Rq2XdEy0Ntd5_1nb4xu4m8gIaza3Emz",
    },
    sources: [
      { label: "Official event page · India Innovates 2026", href: "https://indiainnovates.org/" },
      { label: "Official results portal (privacy-protected)", href: "https://indiainnovates.org/results.html" },
    ],
  },
  {
    id: "oriental-techhack-2026",
    year: "2026",
    sortDate: "2026-04-30",
    category: "Awards & Recognition",
    date: "30 Apr 2026",
    title: "Oriental TechHack 2.0",
    subtitle: "OIST Bhopal · National Hackathon",
    description: "A national student hackathon hosted by OIST Bhopal.",
    resultSummary: "Top 20 · self-reported",
    verification: "conflicting",
    reportedOutcome: "Top 20 (official report lists 200+ participating teams, including 72 external teams).",
    eventDateDetail: "30 April 2026 · OIST Bhopal",
    image: {
      src: "/achievements/oriental-techhack-2026.jpg",
      alt: "Team photo at the Oriental TechHack 2.0 event",
      href: "https://drive.google.com/drive/folders/1kJt20D7BIVfVBmPeX5wj-USj6zGE008k",
    },
    sources: [
      { label: "Official event & results page · OIST Bhopal", href: "https://www.oriental.ac.in/oist-bhopal/techhack-2" },
    ],
  },
  {
    id: "sih-2026-internal",
    year: "2026",
    sortDate: "2026-09-08",
    category: "Global & National Competitions",
    date: "8–9 Sep 2026 · reported",
    title: "SIH 2026 Internal Pre-Qualifier",
    subtitle: "Team Billa Crew · Galgotias University",
    description: "Presented a healthcare access platform at the university qualifier.",
    resultSummary: "Rank 15 of 498 teams · self-reported",
    verification: "conflicting",
    reportedOutcome:
      "Rank 15 of 498 teams · Team Billa Crew (press coverage reports 406 entries, 152 offline selections).",
    eventDateDetail: "8–9 September 2026 (reported) · Galgotias University",
    projectName: "Swasthya – Healthcare Access Platform",
    projectDescription: "AI-assisted rural healthcare coordination and referral platform.",
    image: {
      src: "/achievements/sih-2026-internal-pre-qualifier.jpg",
      alt: "Billa Crew members at the SIH 2026 internal pre-qualifier",
      href: "https://lnkd.in/p/gns2PCKu",
    },
    sources: [
      { label: "Press coverage · Republic World", href: "https://www.republicworld.com/initiatives/galgotias-university-organises-smart-india-hackathon-2026-pre-qualifier-for-deep-tech-and-student-innovation-2026-09-16-137087" },
      {
        label: "LinkedIn post · Rank 15 of 498 teams",
        href: "https://www.linkedin.com/posts/mradityasingh_smartindiahackathon-sih2026-swasthya-ugcPost-7503789914464112640-sSWL/",
      },
      { label: "GitHub · Swasthya repository", href: "https://github.com/MrAditya-Singh/Swasthya" },
      { label: "YouTube · Swasthya team demo", href: "https://www.youtube.com/watch?v=mWwSgpitlwA" },
    ],
  },
];

const chronologicalMilestones = [...milestones].sort((left, right) => {
  const yearOrder = left.year.localeCompare(right.year);
  if (yearOrder !== 0) return yearOrder;
  if (!left.sortDate) return 1;
  if (!right.sortDate) return -1;
  return left.sortDate.localeCompare(right.sortDate);
});

type MetricItem = {
  value: string;
  label: string;
  sublabel: string;
  evidence: string;
  href?: string;
  milestoneId?: string;
};

const pageSize = 2;
const performanceStats: MetricItem[] = [
  {
    value: "850+",
    label: "DSA Solved",
    sublabel: "Codolio ↗",
    evidence: "Self-reported; a public profile currently states 800+.",
    href: "https://codolio.com/profile/Mr.Aditya",
  },
  {
    value: "1622",
    label: "LeetCode Rating",
    sublabel: "Profile ↗",
    evidence: "Self-reported; profile linked, rating date not verified.",
    href: "https://leetcode.com/u/etsrtFyeZG/",
  },
  {
    value: "1132",
    label: "Codeforces Rating",
    sublabel: "Profile ↗",
    evidence: "Self-reported; profile linked, rating date not verified.",
    href: "https://codeforces.com/profile/Aditya__Yupp",
  },
  {
    value: "1st RU",
    label: "GenAI Hackathon",
    sublabel: "HealthNexus",
    evidence: "Self-reported 1st Runner-Up with HealthNexus (Team Power Rangers).",
    milestoneId: "healthnexus-genai",
  },
  {
    value: "400+",
    label: "AI Club Members",
    sublabel: "Club Head",
    evidence: "Self-reported leadership role at Galgotias Tech Council; 50%+ engagement reported.",
    milestoneId: "ai-club-head",
  },
  {
    value: "AWS",
    label: "Dev Associate",
    sublabel: "Credential ↗",
    evidence: "Credential link supplied; certification details are not independently verified.",
    href: "https://drive.google.com/file/d/1la3v2L155TVqmHl4wNxN9HZRiBVAcLPi/view?usp=drivesdk",
  },
];

export default function Achievements() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState<Milestone | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const filteredMilestones = useMemo(
    () =>
      chronologicalMilestones.filter(
        (milestone) => activeCategory === "All" || milestone.category === activeCategory,
      ),
    [activeCategory],
  );

  const pages = useMemo(
    () =>
      isMobile
        ? filteredMilestones.length
          ? [filteredMilestones]
          : []
        : Array.from({ length: Math.ceil(filteredMilestones.length / pageSize) }, (_, index) =>
            filteredMilestones.slice(index * pageSize, (index + 1) * pageSize),
          ),
    [filteredMilestones, isMobile],
  );

  const selectCategory = (category: CategoryFilter) => {
    setActiveCategory(category);
    setPage(0);
  };

  const openDetails = (milestone: Milestone) => {
    setSelected(milestone);
    dialog.current?.showModal();
  };

  return (
    <section id="achievements" className="deck-section">
      <Reveal className="deck-section-header achievement-header">
        <div className="achievement-heading">
          <span className="mono">Achievements</span>
          <h2 className="deck-section-title">Journey &amp; Milestones</h2>
          <p className="achievement-intro">
            Selected competition results and leadership milestones.
          </p>
        </div>
        <SlideControls
          page={page}
          totalPages={Math.max(1, pages.length)}
          label="achievement"
          onPageChange={setPage}
        />
      </Reveal>

      <div className="achievement-stats achievement-stats-top" aria-label="Key metrics">
        <div className="achievement-stats-heading">
          <span className="mono">Key metrics</span>
          <span>Self-reported · click for source</span>
        </div>
        <div className="achievement-stats-grid">
          {performanceStats.map((stat) =>
            stat.milestoneId ? (
              <button
                className="achievement-stat"
                type="button"
                key={stat.label}
                title={stat.evidence}
                aria-label={`${stat.value} ${stat.label} — open details`}
                onClick={() => {
                  const found = chronologicalMilestones.find((item) => item.id === stat.milestoneId);
                  if (found) openDetails(found);
                }}
              >
                <strong>{stat.value}</strong>
                <span className="achievement-stat-label">{stat.label}</span>
                <span className="achievement-stat-sub">{stat.sublabel}</span>
              </button>
            ) : (
              <a
                className="achievement-stat"
                href={stat.href}
                key={stat.label}
                rel="noopener noreferrer"
                target="_blank"
                title={stat.evidence}
                aria-label={`${stat.value} ${stat.label} — open source`}
              >
                <strong>{stat.value}</strong>
                <span className="achievement-stat-label">{stat.label}</span>
                <span className="achievement-stat-sub">{stat.sublabel}</span>
              </a>
            ),
          )}
        </div>
      </div>

      <div className="achievement-toolbar" aria-label="Filter achievements">
        <div className="achievement-filters">
          <div className="achievement-filter-group" role="group" aria-label="Filter by category">
            <span className="mono">Type</span>
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={activeCategory === category}
                onClick={() => selectCategory(category)}
              >
                {categoryLabels[category]}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="overflow-hidden milestone-viewport">
        <div
          className="flex milestone-track transition-transform duration-500 ease-out motion-reduce:transition-none"
          style={isMobile ? undefined : { transform: `translateX(-${page * 100}%)` }}
          aria-live="polite"
        >
          {pages.length ? (
            pages.map((milestonePage, pageIndex) => {
              return (
                <div
                    key={`${activeCategory}-${pageIndex}`}
                  className={`milestone-page grid w-full flex-shrink-0 grid-cols-1 gap-5 md:grid-cols-2 ${
                    milestonePage.length === 1 ? "milestone-page-single" : ""
                  }`}
                    aria-label={`Achievement page ${pageIndex + 1}`}
                >
                  {milestonePage.map((milestone) => {
                    const index = chronologicalMilestones.findIndex((item) => item.id === milestone.id);
                    return (
                      <article
                        key={milestone.id}
                        className={`milestone-card milestone-${milestone.verification}`}
                      >
                        <span className="milestone-timeline-node" aria-hidden="true" />
                        <div className="milestone-card-top">
                          <div className="milestone-tags">
                            <span className="milestone-date">{milestone.date}</span>
                            <span className="milestone-category">{categoryLabels[milestone.category]}</span>
                          </div>
                          <span className="milestone-index">#{String(index + 1).padStart(2, "0")}</span>
                        </div>
                        <div className="milestone-heading">
                          <div className="milestone-heading-copy">
                            <h3>{milestone.title}</h3>
                            <p className="milestone-subtitle">{milestone.subtitle}</p>
                          </div>
                          {milestone.image && (
                            <a
                              className="milestone-image-link"
                              href={milestone.image.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`View photo source for ${milestone.title}`}
                            >
                              <img src={milestone.image.src} alt={milestone.image.alt} loading="lazy" />
                            </a>
                          )}
                        </div>
                        {milestone.projectName && (
                          <p className="milestone-project-line">{milestone.projectName}</p>
                        )}
                        <div className="milestone-result">
                          <strong>{milestone.resultSummary}</strong>
                        </div>
                        <p className="milestone-description">{milestone.description}</p>
                        <button
                          className="milestone-details-button"
                          type="button"
                          aria-haspopup="dialog"
                          onClick={() => openDetails(milestone)}
                        >
                          Sources &amp; details <span aria-hidden="true">↗</span>
                        </button>
                      </article>
                    );
                  })}
                </div>
              );
            })
          ) : (
            <div className="milestone-empty" role="status">
              {activeCategory === "Performance Highlights"
                ? "Performance highlights are summarized below."
                : "No achievements match these filters."}
            </div>
          )}
        </div>
      </div>

      <dialog
        ref={dialog}
        className="milestone-dialog milestone-dialog-minimal"
        aria-label={selected ? `${selected.title} details` : "Achievement details"}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        onClose={() => setSelected(null)}
      >
        {selected && (
          <div className="milestone-dialog-content" key={selected.id}>
            <button
              className="x"
              type="button"
              aria-label="Close achievement details"
              onClick={() => dialog.current?.close()}
            >
              ✕
            </button>
            <div className="milestone-dialog-heading">
              <span className="mono">{selected.year} · {selected.category}</span>
              <h3>{selected.title}</h3>
              <p>{selected.subtitle}</p>
              {selected.verificationLabel && (
                <span className={`milestone-status milestone-${selected.verification}`}>
                  {selected.verificationLabel}
                </span>
              )}
            </div>
            <div
              className={`milestone-detail-grid${selected.resultAnnouncement ? "" : " milestone-detail-grid-single"}`}
            >
              <div>
                <span>Event date / period</span>
                <strong>{selected.eventDateDetail ?? selected.date}</strong>
              </div>
              {selected.resultAnnouncement && (
                <div>
                  <span>Result announcement</span>
                  <strong>{selected.resultAnnouncement}</strong>
                </div>
              )}
            </div>
            <div className="milestone-detail-claim">
              <span className="mono">Self-reported outcome · not independently verified</span>
              <strong>{selected.reportedOutcome}</strong>
            </div>
            {selected.verificationNote && (
              <p className="milestone-verification-note">{selected.verificationNote}</p>
            )}
            {(selected.projectName || selected.projectDescription) && (
              <div className="milestone-project-detail">
                <span className="mono">Project</span>
                <strong>{selected.projectName ?? "Not supplied"}</strong>
                {selected.projectDescription && <p>{selected.projectDescription}</p>}
              </div>
            )}
            {selected.eventContext && (
              <p className="milestone-event-context">{selected.eventContext}</p>
            )}
            <div className="milestone-sources">
              <span className="mono">Sources &amp; verification</span>
              {selected.sources.length ? (
                <ul>
                  {selected.sources.map((source) => (
                    <li key={source.href}>
                      <a href={source.href} target="_blank" rel="noopener noreferrer">
                        {source.label} <span aria-hidden="true">↗</span>
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p>No public organizer or result source was identified. An event page, result link, or certificate is needed.</p>
              )}
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
