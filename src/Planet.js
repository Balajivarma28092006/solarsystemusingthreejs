import * as THREE from 'three';

const textureLoader = new THREE.TextureLoader();
const sunTexture = textureLoader.load('8k_sun.jpg');
const earthTexture = textureLoader.load('8k_earth_daymap.jpg');
const moonTexture = textureLoader.load('8k_moon.jpg');
const mercuryTexture = textureLoader.load('8k_mercury.jpg');
const venusTexture = textureLoader.load('8k_venus_surface.jpg');
const marsTexture = textureLoader.load('8k_mars.jpg');
const jupiterTexture = textureLoader.load("8k_jupiter.jpg");
const uranusTexture = textureLoader.load("2k_uranus.jpg");
const neptuneTexture = textureLoader.load("2k_neptune.jpg");
const saturnTexture = textureLoader.load("8k_saturn.jpg");

// Materials
const sunMaterial = new THREE.MeshBasicMaterial({ map: sunTexture });
const earthMaterial = new THREE.MeshStandardMaterial({ map: earthTexture });
const moonMaterial = new THREE.MeshStandardMaterial({ map: moonTexture });
const mercuryMaterial = new THREE.MeshStandardMaterial({ map: mercuryTexture });
const venusMaterial = new THREE.MeshStandardMaterial({ map: venusTexture });
const marsMaterial = new THREE.MeshStandardMaterial({ map: marsTexture });
const jupiterMaterial = new THREE.MeshStandardMaterial({ map: jupiterTexture});
const uranusMaterial = new THREE.MeshStandardMaterial({ map: uranusTexture});
const neptuneMaterial = new THREE.MeshStandardMaterial({ map: neptuneTexture});
const saturnMaterial = new THREE.MeshStandardMaterial({map: saturnTexture});

const planetData = [
    { 
        name: 'Mercury', 
        radius: 0.5, 
        distance: 10, 
        speed: 0.01, 
        material: mercuryMaterial, 
        moons: [] 
    },
    { 
        name: 'Venus', 
        radius: 0.8, 
        distance: 15, 
        speed: 0.007, 
        material: venusMaterial, 
        moons: [] 
    },
    { 
        name: 'Earth', 
        radius: 1, 
        distance: 20, 
        speed: 0.005, 
        material: earthMaterial, 
        moons: [
            { name: 'Moon', radius: 0.3, distance: 3, speed: 0.015, material: moonMaterial }
        ] 
    },
    { 
        name: 'Mars', 
        radius: 0.7, 
        distance: 25, 
        speed: 0.003, 
        material: marsMaterial, 
        moons: [
            { name: 'Phobos', radius: 0.1, distance: 2, speed: 0.02, material: moonMaterial },
            { name: 'Deimos', radius: 0.2, distance: 3, speed: 0.015, material: moonMaterial }
        ] 
    },
    { 
        name: 'Jupiter', 
        radius: 2.5, 
        distance: 35, 
        speed: 0.002, 
        material: jupiterMaterial, 
        moons: [
            { name: 'Io', radius: 0.3, distance: 4, speed: 0.02, material: moonMaterial },
            { name: 'Europa', radius: 0.25, distance: 5, speed: 0.018, material: moonMaterial },
            { name: 'Ganymede', radius: 0.4, distance: 6, speed: 0.016, material: moonMaterial },
            { name: 'Callisto', radius: 0.35, distance: 7, speed: 0.014, material: moonMaterial }
        ] 
    },
    { 
        name: 'Saturn', 
        radius: 2, 
        distance: 45, 
        speed: 0.0015, 
        material: saturnMaterial, 
        moons: [
            { name: 'Titan', radius: 0.4, distance: 6, speed: 0.018, material: moonMaterial },
            { name: 'Rhea', radius: 0.3, distance: 5, speed: 0.02, material: moonMaterial }
        ] 
    },
    { 
        name: 'Uranus', 
        radius: 1.5, 
        distance: 55, 
        speed: 0.001, 
        material: uranusMaterial, 
        moons: [
            { name: 'Miranda', radius: 0.2, distance: 3, speed: 0.02, material: moonMaterial },
            { name: 'Titania', radius: 0.25, distance: 4, speed: 0.018, material: moonMaterial }
        ] 
    },
    { 
        name: 'Neptune', 
        radius: 1.4, 
        distance: 65, 
        speed: 0.0008, 
        material: neptuneMaterial, 
        moons: [
            { name: 'Triton', radius: 0.3, distance: 4, speed: 0.017, material: moonMaterial }
        ] 
    }
];


function createSphere (radius, material) {
  const geometry = new THREE.SphereGeometry(1, 32, 32);
  const mesh =  new THREE.Mesh(geometry, material);
  mesh.scale.setScalar(radius);
  return mesh;
}

export function createPlanets(scene) {
    // Create the sun mesh and add it to the scene
    const sun = createSphere(5, sunMaterial);
    scene.add(sun);

    // Create planet meshes including their moons, add them to the scene, and collect into an array
    const planetMeshes = planetData.map((planet) => {
        const planetMesh = createSphere(planet.radius, planet.material);
        planetMesh.position.x = planet.distance;
        planetMesh.userData = { ...planet };

        // Create and add moons to this planet mesh
        planet.moons.forEach((moon) => {
            const moonMesh = createSphere(moon.radius, moon.material);
            moonMesh.position.x = moon.distance;
            moonMesh.userData = { ...moon };
            planetMesh.add(moonMesh);
        });

        scene.add(planetMesh);
        return planetMesh;
    });

    // Return an object with planetMeshes array and sun mesh reference
    return { planetMeshes, sun };
}
