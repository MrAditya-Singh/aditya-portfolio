import { site } from "@/data/site";
import Reveal from "./Reveal";
import Wave from "./Wave";

export default function About() {
  return (
    <div className="alt">
      <Wave />
      <section id="about">
        <div className="ab">
          <Reveal className="bw">
            <span className="star" style={{ left: -30, top: "60%" }}>✦</span>
            <span className="star" style={{ right: -20, top: "10%", animationDelay: "-1.5s" }}>✦</span>
            <div className="band" />
            <div className="clip" />
            <div className="bd">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/avatar/center.png" alt={`${site.name} badge photo`} />
              <b>{site.name}</b>
              <span>AI/ML · {site.university}</span>
            </div>
          </Reveal>
          <Reveal>
            <h3>Hello!</h3>
            <p>
              <b>My name is Aditya.</b> I&apos;m a Computer Science student specializing in Artificial
              Intelligence and Machine Learning, and I care about building clear, useful, well-crafted products.
            </p>
            <p>
              I&apos;m curious by default and practical by habit. Generative AI, LLM applications, deep
              learning, NLP and AI agents pull me in — and I love pairing them with full-stack development so
              ideas become things people can use.
            </p>
            <p>
              Hackathons are where I learn fastest: building under pressure, working in teams and shipping. I
              also practice competitive programming to keep my problem-solving sharp, and I lead the AI Club at
              Galgotias Tech Council.
            </p>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
