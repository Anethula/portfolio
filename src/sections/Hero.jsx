import { Icon, Plane } from "../components/Icon";
import SocialLinks from "../components/SocialLinks";

export default function Hero() {
  return (
    <section className="hero">
      <div className="intro">
        <div className="hello">
          <a className="portrait" href="#about" aria-label="About Arnav Nethula">
            <img src={`${import.meta.env.BASE_URL}assets/portrait.webp`} alt="Arnav Nethula" width="80" height="80" />
          </a>
          <p className="greeting">Hey, I’m</p>
        </div>
        <h1><span>Arnav</span> <br /><span>Nethula</span>
          <svg className="paper-plane" viewBox="0 0 215 106" aria-hidden="true">
            <path d="M5 94C50 89 93 53 70 42S31 114 173 28" stroke="currentColor"
              strokeWidth="2" strokeDasharray="6 7" strokeLinecap="round" fill="none" />
            <g transform="translate(181 25) rotate(-35) scale(1.22)"><Plane /></g>
          </svg>
          <svg className="brush" viewBox="0 0 400 26" aria-hidden="true">
            <path fill="currentColor" d="M0 22C81 1 296-9 400 14L362 11 391 16Q194 0 19 25L45 19Z" />
          </svg>
        </h1>
        <p className="role">Backend &amp; AI Engineer</p>
        <a className="action" href="#map">
          <Icon name="map" size={21} /> Explore the map <Icon name="arrow" size={22} />
        </a>
      </div>
      <SocialLinks />
    </section>
  );
}
