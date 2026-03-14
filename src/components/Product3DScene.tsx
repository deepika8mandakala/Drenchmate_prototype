"use client";

import { useRef, useEffect } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

function createDeviceModel(parent: THREE.Group) {
  const group = new THREE.Group();

  // Main base
  const baseGeom = new THREE.BoxGeometry(2.4, 0.5, 1.0);
  const baseMat = new THREE.MeshStandardMaterial({ color: 0xf3f3f5, metalness: 0.2, roughness: 0.7 });
  const base = new THREE.Mesh(baseGeom, baseMat);
  base.position.set(0, -0.25, 0);
  base.castShadow = true;
  base.receiveShadow = true;
  group.add(base);

  // Front fascia
  const fasciaGeom = new THREE.BoxGeometry(2.2, 0.6, 0.6);
  const fasciaMat = new THREE.MeshStandardMaterial({ color: 0xdadce1, metalness: 0.3, roughness: 0.6 });
  const fascia = new THREE.Mesh(fasciaGeom, fasciaMat);
  fascia.position.set(0, 0.15, 0);
  fascia.castShadow = true;
  fascia.receiveShadow = true;
  group.add(fascia);

  // Top housing
  const topGeom = new THREE.BoxGeometry(2.0, 0.4, 0.7);
  const topMat = new THREE.MeshStandardMaterial({ color: 0xe5e7ec, metalness: 0.25, roughness: 0.5 });
  const top = new THREE.Mesh(topGeom, topMat);
  top.position.set(0, 0.65, 0);
  top.castShadow = true;
  group.add(top);

  // Touch display panel
  const panelGeom = new THREE.BoxGeometry(1.4, 0.35, 0.05);
  const panelMat = new THREE.MeshStandardMaterial({ color: 0x111111, metalness: 0.5, roughness: 0.4 });
  const panel = new THREE.Mesh(panelGeom, panelMat);
  panel.position.set(0, 0.7, 0.4);
  panel.castShadow = true;
  group.add(panel);

  // Display glow
  const displayGeom = new THREE.PlaneGeometry(1.0, 0.22);
  const displayMat = new THREE.MeshBasicMaterial({ color: 0x2d9d5f, transparent: true, opacity: 0.7 });
  const display = new THREE.Mesh(displayGeom, displayMat);
  display.position.set(0, 0.7, 0.425);
  group.add(display);

  // Four soaking chambers at the front
  const chamberSpacing = 0.45;
  const chamberRadius = 0.16;
  const chamberHeight = 0.7;
  const seedColors = [0xc47a3c, 0xc2a673, 0x9cbf4b, 0xf5e1b5];

  for (let i = 0; i < 4; i += 1) {
    const x = -0.7 + i * chamberSpacing;

    const glassGeom = new THREE.CylinderGeometry(chamberRadius, chamberRadius, chamberHeight, 24);
    const glassMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.1,
      roughness: 0.1,
      transparent: true,
      opacity: 0.35,
    });
    const glass = new THREE.Mesh(glassGeom, glassMat);
    glass.position.set(x, 0.35, 0.25);
    glass.castShadow = true;
    group.add(glass);

    const seedGeom = new THREE.CylinderGeometry(chamberRadius * 0.92, chamberRadius * 0.92, chamberHeight * 0.4, 24);
    const seedMat = new THREE.MeshStandardMaterial({
      color: seedColors[i],
      metalness: 0.15,
      roughness: 0.8,
    });
    const seeds = new THREE.Mesh(seedGeom, seedMat);
    seeds.position.set(x, 0.15, 0.25);
    seeds.castShadow = true;
    group.add(seeds);

    const labelGeom = new THREE.BoxGeometry(0.18, 0.06, 0.04);
    const labelMat = new THREE.MeshStandardMaterial({ color: 0x111111, metalness: 0.3, roughness: 0.5 });
    const label = new THREE.Mesh(labelGeom, labelMat);
    label.position.set(x, -0.05, 0.45);
    group.add(label);
  }

  // Right-side water reservoir
  const reservoirGeom = new THREE.CylinderGeometry(0.3, 0.3, 1.0, 32);
  const reservoirMat = new THREE.MeshStandardMaterial({
    color: 0x7ec8e3,
    metalness: 0.2,
    roughness: 0.3,
    transparent: true,
    opacity: 0.8,
  });
  const reservoir = new THREE.Mesh(reservoirGeom, reservoirMat);
  reservoir.position.set(1.15, 0.3, -0.1);
  reservoir.castShadow = true;
  group.add(reservoir);

  // Dispensing tray at the front
  const trayGeom = new THREE.BoxGeometry(1.4, 0.08, 0.4);
  const trayMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.5, roughness: 0.5 });
  const tray = new THREE.Mesh(trayGeom, trayMat);
  tray.position.set(0, -0.45, 0.45);
  tray.castShadow = true;
  group.add(tray);

  parent.add(group);
  return group;
}

export default function Product3DScene() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf6f2e9);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(3, 1.7, 3.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const floorGeom = new THREE.PlaneGeometry(8, 8);
    const floorMat = new THREE.MeshStandardMaterial({ color: 0xe8e0d0, roughness: 0.9 });
    const floor = new THREE.Mesh(floorGeom, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.5;
    floor.receiveShadow = true;
    scene.add(floor);

    const deviceGroup = new THREE.Group();
    createDeviceModel(deviceGroup);
    scene.add(deviceGroup);

    const ambient = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambient);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.2);
    dirLight.position.set(5, 6, 4);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 1024;
    dirLight.shadow.mapSize.height = 1024;
    scene.add(dirLight);

    const pointLight = new THREE.PointLight(0xd4af37, 0.4);
    pointLight.position.set(-3, 3, 2);
    scene.add(pointLight);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableZoom = true;
    controls.minDistance = 2.2;
    controls.maxDistance = 6;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.7;

    let raf = 0;
    const animate = () => {
      raf = requestAnimationFrame(animate);
      const time = performance.now() * 0.001;
      deviceGroup.rotation.y = time * 0.2;
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(raf);
      controls.dispose();
      renderer.dispose();
      if (container?.contains(renderer.domElement)) {
        renderer.domElement.remove();
      }
    };
  }, []);

  return <div ref={containerRef} className="absolute inset-0 min-h-[280px]" />;
}
