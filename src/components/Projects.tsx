"use client";

import { useEffect, useRef, useState } from "react";
import { projects, site, type Project } from "@/data/site";
import Reveal from "./Reveal";
import Wave from "./Wave";
import SlideControls from "./SlideControls";

const projectImageClassName = (imageFit: Project["imageFit"]) => {
  if (imageFit === "contain") return "project-logo-image";
  if (imageFit === "cover-top") return "project-cover-top";
  return undefined;
};

export default function Projects() {
  const dlg = useRef<HTMLDialogElement>(null);
  const [sel, setSel] = useState(0);
  const [page, setPage] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const p = projects[sel];
  const totalPages = Math.ceil(projects.length / 2);
  const visibleProjects = isMobile ? projects : projects.slice(page * 2, page * 2 + 2);

  const open = (i: number) => {
    setSel(i);
    dlg.current?.showModal();
  };

  return (
    <div className="alt">
      <Wave />
      <section id="projects">
        <Reveal className="hd deck-section-header">
          <div>
            <span className="mono">Featured projects</span>
            <h2>
              Things I&apos;ve <i>built.</i>
            </h2>
          </div>
          <SlideControls page={page} totalPages={totalPages} label="project" onPageChange={setPage} />
        </Reveal>
        <div className="pg">
          {visibleProjects.map((x, index) => {
            const projectIndex = isMobile ? index : page * 2 + index;
            return (
              <Reveal key={x.name}>
                <div
                  className="pc"
                  role="button"
                  tabIndex={0}
                  aria-haspopup="dialog"
                  onClick={() => open(projectIndex)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      open(projectIndex);
                    }
                  }}
                >
                  <div className="pv" style={{ background: x.gradient }}>
                    {x.image ? (
                      <img
                        className={projectImageClassName(x.imageFit)}
                        src={x.image}
                        alt={`${x.name} project preview`}
                      />
                    ) : (
                      <b>{x.name[0]}</b>
                    )}
                    <em>0{projectIndex + 1}</em>
                  </div>
                  <div className="pb">
                    <h3>{x.name}</h3>
                    <p>{x.description}</p>
                    <div className="st">
                      {x.tags.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                    <span className="btn" style={{ alignSelf: "flex-start" }}>
                      View details ↗
                    </span>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <dialog
        ref={dlg}
        aria-label="Project details"
        onClick={(e) => {
          if (e.target === e.currentTarget) dlg.current?.close();
        }}
      >
        <button className="x" type="button" aria-label="Close" onClick={() => dlg.current?.close()}>
          ✕
        </button>
        <div className="pv" style={{ background: p.gradient }}>
          {p.image ? (
            <img
              className={projectImageClassName(p.imageFit)}
              src={p.image}
              alt={`${p.name} project preview`}
            />
          ) : (
            <b>{p.name[0]}</b>
          )}
        </div>
        <div className="dm">
          <h3>{p.name}</h3>
          <p>{p.description}</p>
          <ul>
            {p.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <div className="st" style={{ marginBottom: 18 }}>
            {p.tags.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          <a className="btn" href={p.github ?? site.github} target="_blank" rel="noopener noreferrer">
            {p.github ? "GitHub" : "More on GitHub"}
          </a>{" "}
          {p.demo && (
            <a className="btn p" href={p.demo} target="_blank" rel="noopener noreferrer">
              Live Demo
            </a>
          )}
        </div>
      </dialog>
    </div>
  );
}
