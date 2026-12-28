import { extraExperiences } from "../constants";

export default function ExtraExperiences() {
  return (
    <section className="entry beyond">
      <h1>Beyond work</h1>
      {extraExperiences.map(({ title, category, description, logo }) => (
        <article className="activity panel" key={title}>
          <header>
            <div>
              <h2>{title}</h2>
              <p className="eyebrow">{category}</p>
            </div>
            <img src={import.meta.env.BASE_URL + "assets/beyond/" + logo} alt="" />
          </header>
          <p>{description}</p>
        </article>
      ))}
    </section>
  );
}
