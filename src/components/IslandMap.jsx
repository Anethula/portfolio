import { mediaHook } from "../useMedia";
import { destinations } from "../destinations";
import { Plane } from "./Icon";

const usePortrait = mediaHook("(max-aspect-ratio: 1/1)");

// Coordinates in the atlas viewBox, shared by the links and flight paths.
const wide = [[130, 158], [465, 107], [846, 132], [740, 365], [403, 332], [110, 387]];
const tall = [[98, 92], [303, 122], [282, 337], [97, 296], [105, 516], [300, 549]];

function arc([x, y], [endX, endY]) {
  const bend = Math.abs(x - endX) < 140;
  const midX = (x + endX) / 2 + (bend ? 85 : 0);
  const midY = (y + endY) / 2 - (bend ? 0 : 90);
  return `M${x} ${y} Q${midX} ${midY} ${endX} ${endY}`;
}

function Island({ index }) {
  const position = `${(index % 3) * 50}% ${index < 3 ? 0 : 100}%`;
  return <span aria-hidden="true" className="island" style={{ backgroundPosition: position }} />;
}

export default function IslandMap({ from, to, onArrive }) {
  const vertical = usePortrait();
  const points = vertical ? tall : wide;
  const [width, height] = vertical ? [400, 660] : [1000, 500];
  const flying = to !== undefined;
  const path = flying && arc(points[from], points[to]);
  const [originX, originY] = points[from];

  return (
    <section className={flying ? "atlas flight" : "atlas"} aria-hidden={flying}
      onAnimationEnd={flying ? onArrive : undefined}>
      <h1>{flying ? destinations[to].label : "Island map"}</h1>
      <div className="chart" style={{ transformOrigin: `${originX / width * 100}% ${originY / height * 100}%` }}>
        <svg aria-hidden="true" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
          <g stroke="#52677a" strokeWidth="1.6" strokeDasharray="5 7" fill="none">
            {points.slice(1).map((point, i) => <path key={i} d={arc(points[i], point)} />)}
          </g>
          {flying && (
            <>
              <path d={path} stroke="#d04426" fill="none" strokeWidth="3" strokeDasharray="6 5" />
              <g>
                <animateMotion dur="0.68s" path={path} fill="freeze" rotate="auto" />
                <Plane />
              </g>
            </>
          )}
        </svg>
        {destinations.map(({ label, id }, index) => {
          const [x, y] = points[index];
          return (
            <a key={id} className="stop" href={`#${id}`} tabIndex={flying ? -1 : undefined}
              data-target={to === index} aria-current={!flying && from === index ? "location" : undefined}
              style={{ left: `${100 * x / width}%`, top: `${100 * y / height}%` }}>
              <Island index={index} />
              <span>{label}</span>
            </a>
          );
        })}
      </div>
    </section>
  );
}
