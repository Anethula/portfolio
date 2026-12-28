import Waterfalls from "./Waterfalls";

function FallingLeaves() {
  return Array.from({ length: 6 }, (_, i) => <i key={i} className="leaf" />);
}

export default function Scenery({ section }) {
  return (
    <div className={`scenery scene-${section}`} aria-hidden="true">
      {(section === "home" || section === "experience") && (
        <><span className="cloud" /><span className="cloud" /></>
      )}
      {section === "home" && <Waterfalls />}
      {(section === "about" || section === "extra-experiences") && <FallingLeaves />}
      {section === "work" && <span className="sunlight" />}
      {section === "contact" && (
        <svg className="reflections" viewBox="0 0 200 48" fill="none" stroke="white" strokeLinecap="round">
          <path d="M75 4h8m12 0h4M51 16h19m8 0h4M100 19h6M6 32h9m4 0h15M105 42h16" />
          <path d="M30 7h10m51 6h16M14 23h13m35 0h10M123 31h16m5 0h8M47 44h27" />
        </svg>
      )}
    </div>
  );
}
