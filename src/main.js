import { setUpControls } from "./Controls.js";
import { setupOrbits } from "./Orbit.js";
import { createPlanets } from "./Planet.js";
import { addLights, getCamera, getRenderer, setupScene } from "./Scene.js";
import { setupTooltip } from "./Tooltip.js";

const scene = setupScene();
addLights(scene);

const camera = getCamera();
const renderer = getRenderer();
document.body.appendChild(renderer.domElement);

const { planetMeshes, sun } = createPlanets(scene);

setupOrbits(scene, planetMeshes);

const controls = setUpControls(camera, renderer.domElement);
setupTooltip(planetMeshes, camera, renderer, scene);

function animate() {
  sun.rotation.y += 0.009;
  planetMeshes.forEach((planet, i) => {
    planet.rotation.y += planet.userData.speed;
    planet.position.x = Math.sin(planet.rotation.y) * planet.userData.distance;
    planet.position.z = Math.cos(planet.rotation.y) * planet.userData.distance;
    planet.children.forEach((moon, j) => {
      // Skip orbit helpers (they are LineLoop objects tagged with isOrbit)
      if (moon.userData && moon.userData.isOrbit) return;

      moon.rotation.y += moon.userData.speed;
      moon.position.x = Math.sin(moon.rotation.y) * moon.userData.distance;
      moon.position.z = Math.cos(moon.rotation.y) * moon.userData.distance;
    });
  });
  controls.update();
  renderer.render(scene, camera);
  requestAnimationFrame(animate);
}

animate();