import { skillGroups } from "@/data/site";
import Reveal from "./Reveal";

const totalSkills = skillGroups.reduce((sum, group) => sum + group.items.length, 0);

export default function Skills() {
  return (
    <section id="skills" className="deck-section skills-dashboard">
      <Reveal className="deck-section-header skills-header">
        <div>
          <span className="mono">Skills</span>
          <h2 className="deck-section-title">Technical Stack</h2>
          <p className="skills-intro">
            Organized by discipline for quick scanning — from core languages to generative AI systems.
          </p>
        </div>
        <span className="skills-summary-pill mono">
          {skillGroups.length} groups · {totalSkills} skills
        </span>
      </Reveal>

      <div className="skills-bento" role="list" aria-label="Skill categories">
        {skillGroups.map((group) => (
          <article className="skill-group-card" key={group.id} role="listitem">
            <div className="skill-group-head">
              <div className="skill-group-title-wrap">
                <span className="skill-group-index mono">{group.index}</span>
                <div>
                  <h3>{group.title}</h3>
                  <p>{group.subtitle}</p>
                </div>
              </div>
              <span className="skill-group-count mono" aria-label={`${group.items.length} skills`}>
                {String(group.items.length).padStart(2, "0")}
              </span>
            </div>

            <ul className="skill-pill-list" aria-label={`${group.title} skills`}>
              {group.items.map((item) => (
                <li className="skill-pill" key={item}>
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
