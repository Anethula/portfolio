import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useReducedMotion } from "./useMedia";
import { currentRoute, destinations } from "./destinations";
import IslandMap from "./components/IslandMap";
import Scenery from "./components/Scenery";
import Navbar from "./sections/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Projects from "./sections/Projects";
import Experiences from "./sections/Experiences";
import ExtraExperiences from "./sections/ExtraExperiences";
import Contact from "./sections/Contact";

const pages = {
  home: Hero,
  about: About,
  work: Projects,
  experience: Experiences,
  "extra-experiences": ExtraExperiences,
  contact: Contact,
};

function App() {
  const [route, setRoute] = useState(currentRoute);
  const [flight, setFlight] = useState(null);
  const origin = useRef(route.index);
  const reduced = useReducedMotion();
  const { index, map, hash } = route;
  const destination = destinations[index];
  const Page = pages[destination.id];

  useEffect(() => {
    function navigate() {
      const target = currentRoute();
      const travel = !reduced && !target.map && target.index !== origin.current;
      setFlight(travel ? { from: origin.current, to: target.index } : null);
      if (!target.map) origin.current = target.index;
      setRoute(target);
    }
    window.addEventListener("hashchange", navigate);
    return () => window.removeEventListener("hashchange", navigate);
  }, [reduced]);

  useLayoutEffect(() => {
    document.title = `${map ? "Island map" : index ? destination.label : "Backend & AI Engineer"} | Arnav Nethula`;
    const section = document.getElementById(hash) ?? document.querySelector("main");
    if (hash) section.focus({ preventScroll: true });
    section.scrollIntoView({ block: "start" });
  }, [hash, destination, map, index]);

  return (
    <div className={map ? "map-view" : index ? "journal" : "landing"}>
      {!map && <Scenery section={destination.id} />}
      <Navbar key={`navigation-${hash}`} route={route} />
      <main id={map ? "map" : destination.id} tabIndex={-1}>
        {map ? <IslandMap from={origin.current} /> : <Page />}
      </main>
      {flight && !reduced && (
        <IslandMap key={hash} {...flight} onArrive={() => setFlight(null)} />
      )}
    </div>
  );
}

export default App;
