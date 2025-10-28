import { OrbitControls } from "three/examples/jsm/Addons.js";

export function setUpControls (camera, domElement) {
  const controls = new OrbitControls(camera, domElement);
  controls.enableDamping = true;
  controls.maxDistance = 200;
  controls.minDistance = 20;
  return controls;
}