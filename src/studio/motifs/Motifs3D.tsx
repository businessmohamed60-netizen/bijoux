import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { TessellateModifier } from 'three/examples/jsm/modifiers/TessellateModifier.js';
import { alloys } from '../domain/materials';
import type { SemanticLayout } from '../geometry/types';
import { MetalMaterial } from '../rendering/three/materials';
import { parseMotifs, SHAPES, type Motif } from './model';

function Relief({ motif, layout }: { motif: Motif; layout: SemanticLayout }) {
  const geometry = useMemo(() => {
    const { outline, hole } = SHAPES[motif.kind];
    const vectors = (points: [number, number][]) => points.map(([x, y]) => new THREE.Vector2(x * motif.size, y * motif.size));
    const shape = new THREE.Shape(vectors(outline));
    if (hole) shape.holes.push(new THREE.Path(vectors(hole)));
    const flat = new THREE.ExtrudeGeometry(shape, { depth: 0.4, bevelEnabled: false });
    flat.rotateZ((motif.rot * Math.PI) / 180);
    const result = new TessellateModifier(0.45, 6).modify(flat);
    flat.dispose();
    const { innerRadiusMm, radialThicknessMm, axialWidthMm } = layout.shank;
    const half = radialThicknessMm / 2;
    const position = result.getAttribute('position');
    for (let i = 0; i < position.count; i += 1) {
      const z = motif.z + position.getY(i);
      const surface = innerRadiusMm + half + half * Math.sqrt(Math.max(0, 1 - (z / (axialWidthMm / 2)) ** 2));
      const angle = (motif.angle * Math.PI) / 180 + position.getX(i) / (innerRadiusMm + radialThicknessMm);
      const radius = surface - 0.12 + position.getZ(i);
      position.setXYZ(i, Math.cos(angle) * radius, Math.sin(angle) * radius, z);
    }
    result.computeVertexNormals();
    return result;
  }, [motif, layout]);
  useEffect(() => () => geometry.dispose(), [geometry]);
  return (
    <mesh geometry={geometry} castShadow>
      <MetalMaterial color={alloys[layout.metal].color} />
    </mesh>
  );
}

export function Motifs3D({ layout }: { layout: SemanticLayout }) {
  return <>{parseMotifs(layout.config.motifs).map((m, i) => <Relief key={i} motif={m} layout={layout} />)}</>;
}
