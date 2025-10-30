import * as THREE from "three";

export function setupTooltip(planetMeshes, camera, renderer, scene) {
  const raycaster = new THREE.Raycaster();
  const mouse = new THREE.Vector2();
  const tooltip = document.createElement("div");
  tooltip.style.position = "absolute";
  tooltip.style.background = "#222";
  tooltip.style.color = "#fff";
  tooltip.style.padding = "6px";
  tooltip.style.borderRadius = "5px";
  tooltip.style.display = "none";
  document.body.appendChild(tooltip);

  renderer.domElement.addEventListener("mousemove", (event) => {
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObjects(planetMeshes, true);
    if (intersects.length > 0) {
      const obj = intersects[0].object;

      if (obj.userData && obj.userData.isOrbit){
        tooltip.style.display = "none";
        return;
      }

      tooltip.style.left = event.clientX + 15 + "px";
      tooltip.style.top = event.clientY - 10 + "px";
      tooltip.innerHTML = `<b>${obj.userData.name}</b><br>Radius: ${obj.userData.radius}<br>Distance: ${obj.userData.distance}`;
      tooltip.style.display = "block";
    } else {
      tooltip.style.display = "none";
    }
  });
}
