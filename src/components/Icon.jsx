const paths = {
  map: "m2 5 7-3 6 3 7-3v17l-7 3-6-3-7 3z M9 2v17 M15 5v17",
  arrow: "M2 12h19m-7-7 7 7-7 7",
  email: "M2 5h20v14H2z M2 5l10 8L22 5",
  menu: "M2 7h20 M2 16h20",
  close: "M5 5l14 14M5 19 19 5",
  external: "M5 19 19 5 M6 5h13v13",
};

export function Icon({ name, size = 20 }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
      <path d={paths[name]} />
    </svg>
  );
}

export function Plane() {
  return (
    <g stroke="#932f21" strokeWidth="1.3" strokeLinejoin="round">
      <path d="M-22-16 25 0-22 15-12 0Z" fill="#ee5335" />
      <path d="M-12 0 25 0-6 5-12 13Z" fill="#ad3927" />
      <path d="M-12 0 25 0-11 3-12 13Z" fill="#fff1d6" />
    </g>
  );
}
