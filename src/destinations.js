export const destinations = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "work", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "extra-experiences", label: "Beyond" },
  { id: "contact", label: "Contact" },
];

export function currentRoute() {
  const hash = window.location.hash.slice(1);
  const section = ["certifications", "research"].includes(hash) ? "about" : hash;
  const index = destinations.findIndex(({ id }) => id === section);
  return { hash, index: Math.max(index, 0), map: hash === "map" };
}
