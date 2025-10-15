import * as THREE from 'https://unpkg.com/three@0.154.0/build/three.module.js';

// Crear la escena, cámara y renderizador
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75,window.innerWidth / window.innerHeight,0.1,1000);
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Crear cubo
const geometry = new THREE.BoxGeometry(1.5, 1.5, 1.5);

// Crear cubo con diferentes colores
const materials = [
  new THREE.MeshStandardMaterial({ color: 0xf70071 }),
  new THREE.MeshStandardMaterial({ color: 0xff5aa4 }),
  new THREE.MeshStandardMaterial({ color: 0xffc0dc })
];

// Crear cubos
const cubos = [
  new THREE.Mesh(geometry, materials[0]),
  new THREE.Mesh(geometry, materials[1]),
  new THREE.Mesh(geometry, materials[2])
];

// Posicionar los cubos para que no se solapen
cubos[0].position.x = -4;
cubos[1].position.x = 0;
cubos[2].position.x = 4;

// Agregar cubos a la escena
cubos.forEach(cube => scene.add(cube));

// Agregar luz direccional
const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
directionalLight.position.set(3, 3, 3).normalize();
scene.add(directionalLight);

// Posicionar cámara
camera.position.z = 7;

// Velocidades 
const velocidad = [
  { x: 0.01, y: 0.01 },
  { x: 0.04, y: 0.04 },
  { x: 0.08, y: 0.08 }
];

// Función de animación
function animate() {
  cubos.forEach((cubo, i) => {
    cubo.rotation.x += velocidad[i].x;
    cubo.rotation.y += velocidad[i].y;
  });

  renderer.render(scene, camera);
}

// Iniciar animación
renderer.setAnimationLoop(animate);
