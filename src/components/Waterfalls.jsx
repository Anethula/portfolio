// Trace the falls in the original pixel coordinates of each landing illustration.
const compositions = [
  {
    name: "wide", viewBox: "0 0 1672 941",
    falls: [
      ["M1005 354 C990 362 995 401 988 446 L984 568", 30],
      ["M885 392 Q880 397 879 504", 9],
      ["M1333 298 Q1336 304 1338 412", 7],
      ["M1548 346 Q1551 353 1550 439", 9],
    ],
  },
  {
    name: "tablet", viewBox: "0 0 1122 1402",
    falls: [
      ["M248 962 C237 968 237 1002 234 1045 L232 1144", 26],
      ["M150 992 Q147 999 146 1085", 7],
      ["M522 914 Q527 924 528 1088", 9],
      ["M699 956 Q701 966 701 1067", 9],
    ],
  },
  {
    name: "phone", viewBox: "0 0 860 1828",
    falls: [
      ["M141 1264 Q134 1269 134 1301 L133 1404", 18],
      ["M72 1285 Q71 1297 70 1357", 6],
      ["M331 1231 Q334 1239 334 1330", 6],
      ["M452 1260 Q453 1267 453 1325", 5],
    ],
  },
];

function Cascade({ path, width, name }) {
  return (
    <g strokeLinecap="round" fill="none">
      {[-.4, -.22, -.05, .13, .34].map((offset, i) => (
        <path key={offset} className="current" transform={`translate(${offset * width} 0)`}
          d={path} pathLength="100" stroke={`url(#${name}-${i % 2})`}
          strokeWidth={width * (i === 2 ? .15 : .095)}
          style={{ animationDelay: `${-.21 * i}s`, animationDuration: `${1.3 + .17 * i}s` }} />
      ))}
    </g>
  );
}

export default function Waterfalls() {
  return compositions.map(({ name, viewBox, falls }) => (
    <svg key={name} className={`waterfalls ${name}`} viewBox={viewBox} preserveAspectRatio="none">
      <defs>
        {["#fff", "#6bc2e8"].map((color, i) => (
          <linearGradient key={color} id={`${name}-${i}`} x2="0" y2="1">
            <stop stopColor={color} stopOpacity="0" />
            <stop offset=".13" stopColor={color} />
            <stop offset=".65" stopColor={color} />
            <stop offset="1" stopColor={color} stopOpacity="0" />
          </linearGradient>
        ))}
      </defs>
      {falls.map(([path, width]) => <Cascade key={path} name={name} path={path} width={width} />)}
    </svg>
  ));
}
