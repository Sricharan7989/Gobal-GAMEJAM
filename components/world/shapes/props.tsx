import { Instance, Instances } from "@react-three/drei";
import { COLORS } from "@/lib/world-config";
import GreyBox from "./GreyBox";

export function Noticeboard() {
  return (
    <GreyBox
      size={[2.6, 3.4, 0.3]}
      position={[0, 1.75, 0]}
      rotation={[-0.1, -0.35, 0.06]}
    />
  );
}

export function Banners() {
  return (
    <Instances limit={4} castShadow receiveShadow frustumCulled={false}>
      <boxGeometry args={[0.5, 4, 0.15]} />
      <meshStandardMaterial color={COLORS.textLo} />
      {[-1.8, -0.6, 0.6, 1.8].map((x) => (
        <Instance key={x} position={[x, 2, 0]} />
      ))}
    </Instances>
  );
}

export function Well() {
  return (
    <mesh position={[0, 0.5, 0]} castShadow receiveShadow>
      <cylinderGeometry args={[1.6, 1.6, 1, 32]} />
      <meshStandardMaterial color={COLORS.textLo} />
    </mesh>
  );
}

export function PrizeVault() {
  return (
    <>
      <GreyBox size={[0.9, 1.5, 0.9]} position={[-1.2, 0.75, 0]} />
      <GreyBox size={[0.9, 2.2, 0.9]} position={[0, 1.1, 0]} />
      <GreyBox size={[0.9, 1, 0.9]} position={[1.2, 0.5, 0]} />
    </>
  );
}
