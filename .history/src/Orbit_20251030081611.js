import * as THREE from 'three';

export function setupOrbits(scene, planetMeshes) {
  const createOrbitLine = (radius, color = 0xffffff, scale = 1) => {
    const segments = 128;
    const curve = new THREE.EllipseCurve(0, 0, radius * scale, radius * scale, 0, 2 * Math.PI);
    const points = curve.getPoints(segments).map(p => new THREE.Vector3(p.x, 0, p.y));
    const geometry = new THREE.BufferGeometry().setFromPoints(points);

    const material = new THREE.LineBasicMaterial({
      color,
      transparent: true,
      opacity: 0.8,
      linewidth: 2,
      depthWrite: false, // make sure orbits always visible above meshes
      depthTest: false, // draw on top so small moon orbits aren't hidden by planet geometry
    });

    const line = new THREE.LineLoop(geometry, material);
    return line;
  };

  planetMeshes.forEach(planet => {
    // Planet orbit around the sun
    const planetOrbit = createOrbitLine(planet.userData.distance, 0xffffff, 1);
    planetOrbit.position.set(0, 0, 0);
    scene.add(planetOrbit);
    // Moon orbits around their planet
    planet.children.forEach(moon => {
      const moonOrbit = createOrbitLine(
        moon.userData.distance, // make orbits bigger and visible
        0xffffff, 1
      );
      moonOrbit.position.set(0, 0, 0);
      moonOrbit.renderOrder = 999; // force on top
      // Tag orbit so other logic (e.g. animation) can skip it
      moonOrbit.userData = { isOrbit: true };
      planet.add(moonOrbit);
    });
  });
}
