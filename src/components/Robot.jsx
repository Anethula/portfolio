import { Canvas } from "@react-three/fiber";
import { Bounds, Center } from "@react-three/drei";
import { useReducedMotion } from "../useMedia";
import { Astronaut } from "./Astronaut";

export default function Robot() {
  const reduced = useReducedMotion();
  return (
    <figure className="robot" aria-label="Domowik, a toy robot by Annelida">
      <Canvas dpr={[1, 1.5]} frameloop={reduced ? "demand" : "always"}>
        <ambientLight intensity={0.8} />
        <directionalLight position={[5, 6, 4]} intensity={1.4} />
        <hemisphereLight intensity={0.6} groundColor="#1a1a1a" />
        <Bounds fit clip observe margin={1.45} maxDuration={0}>
          <Center><Astronaut animate={!reduced} /></Center>
        </Bounds>
      </Canvas>
    </figure>
  );
}
