import { useEffect, useRef, useState } from "react";
import { Plane } from "../components/Icon";
import { experiences } from "../constants";
import { useReducedMotion } from "../useMedia";

// One equal-length bend per leg, so the plane lands on the center of each label.
const route = "M30 50" + experiences.slice(1).map((_, i) =>
  ` q${i % 2 ? 30 : -30} 50 0 100`).join("");

function CareerRoute({ active, onSelect }) {
  return (
    <nav className="career-route" aria-label="Jump to employer" style={{
      "--stop": `${100 * (active + .5) / experiences.length}%`,
      "--leg": `${100 / experiences.length}%`,
    }}>
      <svg aria-hidden="true" viewBox={`0 0 60 ${experiences.length * 100}`}>
        <path d={route} fill="none" stroke="currentColor" strokeDasharray="4 5" strokeWidth="1.5" />
        {experiences.map(({ job }, index) => (
          <circle key={job} cx="30" cy={50 + 100 * index} r="5" fill="var(--paper)" stroke="currentColor" strokeWidth="2" />
        ))}
        <g className="traveler" style={{ offsetPath: `path("${route}")`, offsetDistance: `${100 * active / Math.max(1, experiences.length - 1)}%` }}>
          <g transform="rotate(-18) scale(.77)"><Plane /></g>
        </g>
      </svg>
      {experiences.map(({ job, date, shortName }, index) => (
        <button key={job} type="button" aria-current={index === active ? "step" : undefined}
          aria-label={job} onClick={() => onSelect(index)}>
          <span>{shortName ?? job}</span>
          <small>{date}</small>
        </button>
      ))}
    </nav>
  );
}

export default function Experiences() {
  const roles = useRef(null);
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    const entries = Array.from(roles.current.children);
    function trackRole() {
      const atEnd = window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const readingLine = Math.max(185, window.innerHeight * .44);
      const index = entries.findLastIndex(entry => entry.getBoundingClientRect().top <= readingLine);
      setActive(atEnd ? entries.length - 1 : Math.max(0, index));
    }
    trackRole();
    window.addEventListener("scroll", trackRole, { passive: true });
    window.addEventListener("resize", trackRole);
    return () => {
      window.removeEventListener("scroll", trackRole);
      window.removeEventListener("resize", trackRole);
    };
  }, []);

  function jumpToRole(index) {
    const entry = roles.current.children[index];
    entry.focus({ preventScroll: true });
    const behavior = reduced ? "instant" : "smooth";
    if (index === 0) window.scrollTo({ top: 0, behavior });
    else entry.scrollIntoView({ behavior, block: "start" });
  }

  return (
    <section className="entry experience">
      <h1>Experience</h1>
      <CareerRoute active={active} onSelect={jumpToRole} />
      <div ref={roles} className="roles">
        {experiences.map(({ job, date, title, contents, logo }, index) => (
          <article className="panel role-entry" key={job} tabIndex={-1} aria-labelledby={`employer-${index}`}>
            <header>
              <div>
                <span className="eyebrow">{date}</span>
                <h2 id={`employer-${index}`}>{job}</h2>
                <p>{title}</p>
              </div>
              <img className="employer-logo" src={import.meta.env.BASE_URL + "assets/employers/" + logo} alt="" />
            </header>
            <ul className="notes">
              {contents.map(([lead, detail]) => <li key={lead}><strong>{lead}</strong> {detail}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
