import { useRef } from "react";
import { motion } from "motion/react";
import { Globe } from "../components/globe";
import { Frameworks } from "../components/Frameworks";
import { Icon } from "../components/Icon";
import { email } from "../constants";

const badges = [
  ["cloud_prac", "Cloud Practitioner"],
  ["ai_prac", "AI Practitioner"],
];

export default function About() {
  const profile = useRef(null);
  return (
    <section className="entry about">
      <h1>About me</h1>
      <div className="panel profile">
        <div className="bio" ref={profile}>
          <img src={`${import.meta.env.BASE_URL}assets/portrait.webp`} alt="Arnav Nethula" />
          <div>
            <p>I’m Arnav Nethula. I build secure backend systems and AI tools, from camera alerts to software that helps researchers prepare clinical reports.</p>
            <p>I’m open to software engineering, full-stack, and AI roles.</p>
            <a className="text-link" href={`mailto:${email}`}>Get in touch <Icon name="email" size={17} /></a>
          </div>
          <ul className="specialties" aria-label="Developer focus">
            {["Coding", "Full Stack", "AI", "Engineering"].map((word) => (
              <motion.li key={word} drag dragConstraints={profile} dragMomentum={false} dragElastic={0}>
                {word}
              </motion.li>
            ))}
          </ul>
        </div>
        <div className="location">
          <Globe />
          <div>
            <h2>New Jersey</h2>
            <p>New York metro area<br />Eastern Time · EST / EDT</p>
          </div>
        </div>
      </div>
      <section className="panel" id="certifications" tabIndex={-1}>
        <h2>Certifications</h2>
        <ul className="badges">
          {badges.map(([file, label]) => (
            <li key={file}>
              <img src={`${import.meta.env.BASE_URL}assets/certifications/${file}.webp`} alt="" loading="lazy" />
              <span>AWS Certified<br /><strong>{label}</strong></span>
            </li>
          ))}
        </ul>
      </section>
      <section className="panel" id="research" tabIndex={-1}>
        <p className="eyebrow">AI research · Co-author</p>
        <h2>Fairness Interventions at Runtime and Model-training</h2>
        <p>I helped develop FIRM, a pipeline that combines causal tracing, targeted fine-tuning, and runtime steering to study how to reduce bias in language models.</p>
        <a className="text-link" href="https://github.com/Zachbot168/Algoverse" target="_blank" rel="noopener noreferrer">
          View code <Icon name="external" size={17} />
        </a>
      </section>
      <section className="panel tools">
        <h2>Tech stack</h2>
        <p>The languages, frameworks, and tools I use for backend systems and AI applications.</p>
        <Frameworks />
      </section>
    </section>
  );
}
