import * as THREE from "three";

export function setupScene() {
  const scene = new THREE.Scene();

  const textureLoader = new THREE.TextureLoader();

  const starTexture = textureLoader.load("8k_stars.jpg");
  const milkyWayTexture = textureLoader.load("8k_stars_milky_way.jpg");

  // background (far)
  milkyWayTexture.mapping = THREE.EquirectangularReflectionMapping;
  milkyWayTexture.colorSpace = THREE.SRGBColorSpace;
  scene.background = milkyWayTexture;

  // optional foreground star sphere
  const geometry = new THREE.SphereGeometry(500, 64, 64);
  const material = new THREE.MeshBasicMaterial({
    map: starTexture,
    side: THREE.BackSide, // faces inward
  });
  const starSphere = new THREE.Mesh(geometry, material);
  scene.add(starSphere);

  return scene;
}

export function addLights(scene) {
  scene.add(new THREE.AmbientLight(0xffffff, 0.3));
  scene.add(new THREE.PointLight(0xffffff, 1000));
}

export function getCamera() {
  const camera = new THREE.PerspectiveCamera(
    35,
    window.innerWidth / window.innerHeight,
    0.1,
    400
  );
  camera.position.set(0, 5, 100);
  return camera;
}

export function getRenderer() {
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  return renderer;
}
