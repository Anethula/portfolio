import { useRef, useState } from "react";
import { destinations } from "../destinations";
import { Icon } from "../components/Icon";

export default function Navbar({ route }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);

  function dismiss(event) {
    if (event.key === "Escape" && open) {
      setOpen(false);
      toggle.current.focus();
    }
  }

  return (
    <header className="masthead" onKeyDown={dismiss}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}>
      <a className="signature" href="#home" aria-label="Arnav Nethula, home">
        AN
        <svg viewBox="0 0 78 13" aria-hidden="true">
          <path fill="currentColor" d="M0 11Q25 0 77 2 30 5 12 11L27 6Z" />
        </svg>
      </a>
      <button className="menu-toggle" ref={toggle} aria-controls="sections" aria-expanded={open}
        aria-label={open ? "Close navigation" : "Open navigation"} onClick={() => setOpen(!open)}>
        <Icon name={open ? "close" : "menu"} size={25} />
      </button>
      <nav id="sections" aria-label="Portfolio" data-open={open} onClick={() => setOpen(false)}>
        {destinations.map(({ id, label }, i) => (
          <a key={id} href={`#${id}`} aria-current={!route.map && route.index === i ? "page" : undefined}>
            {id === "contact" && <Icon name="email" size={18} />}
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}
