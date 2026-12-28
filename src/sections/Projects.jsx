import { useLayoutEffect, useRef, useState } from "react";
import { myProjects } from "../constants";
import { Icon } from "../components/Icon";

function ProjectDetails({ project, onClose }) {
  const dialog = useRef(null);

  useLayoutEffect(() => {
    const modal = dialog.current;
    modal.showModal();
    return () => modal.close();
  }, []);

  return (
    <dialog ref={dialog} aria-labelledby="project-title" onCancel={onClose}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <article>
        <button className="round close" aria-label="Close project details" onClick={onClose} autoFocus>
          <Icon name="close" />
        </button>
        <img src={project.image} alt={project.title} />
        <div className="details-copy">
          <p className="eyebrow">{project.tags.join(" · ")}</p>
          <h2 id="project-title">{project.title}</h2>
          <p>{project.description}</p>
          <ul className="notes">
            {project.subDescription.map((detail) => <li key={detail}>{detail}</li>)}
          </ul>
          {project.href && (
            <a className="text-link" href={project.href} target="_blank" rel="noopener noreferrer">
              View code <Icon name="external" size={18} />
            </a>
          )}
        </div>
      </article>
    </dialog>
  );
}

export default function Projects() {
  const [selected, setSelected] = useState(null);

  return (
    <section className="entry projects" aria-label="Selected projects">
      <h1>Projects</h1>
      <div className="gallery">
        {myProjects.map((project, index) => (
          <button key={project.id} className="panel preview" aria-haspopup="dialog"
            aria-label={`View details about ${project.title}`} onClick={() => setSelected(project)}>
            <img src={project.image} alt="" loading={index < 2 ? "eager" : "lazy"} />
            <span className="project-copy">
              <span className="eyebrow">{project.tags.slice(0, 3).join(" · ")}</span>
              <span className="project-name">{project.title}</span>
              <span>{project.description}</span>
              <span className="text-link">Project details <Icon name="arrow" size={18} /></span>
            </span>
          </button>
        ))}
      </div>
      {selected && <ProjectDetails project={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
