import * as THREE from 'three';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x1e293b);

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.set(0, 2, 6);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
scene.add(ambientLight);

const dirLight = new THREE.DirectionalLight(0xffffff, 1);
dirLight.position.set(5, 10, 7);
scene.add(dirLight);

// 1. Floor block
const floor = new THREE.Mesh(
  new THREE.BoxGeometry(12, 0.5, 12),
  new THREE.MeshStandardMaterial({ color: 0x334155 })
);
floor.position.set(0, -0.25, 0);
scene.add(floor);

// 2. Simple gun block (skin color on a box)
const gunBlock = new THREE.Mesh(
  new THREE.BoxGeometry(0.4, 0.4, 1.4),
  new THREE.MeshStandardMaterial({ color: 0x22c55e })
);
gunBlock.position.set(0.8, 1.3, 4.2);
scene.add(gunBlock);

// 3. Target block
const targetBlock = new THREE.Mesh(
  new THREE.BoxGeometry(1.2, 1.2, 1.2),
  new THREE.MeshStandardMaterial({ color: 0xef4444 })
);
targetBlock.position.set(0, 0.6, -2);
scene.add(targetBlock);

camera.lookAt(0, 1, -2);

function animate() {
  requestAnimationFrame(animate);
  renderer.render(scene, camera);
}

animate();
