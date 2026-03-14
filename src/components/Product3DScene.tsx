"use client";

import { useRef, useEffect } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

function createDeviceModel(parent: THREE.Group) {
  const group = new THREE.Group();

  const bodyGeom = new THREE.BoxGeometry(1.2, 0.8, 0.5);
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0x1e7a4a, metalness: 0.1, roughness: 0.6 });
  const body = new THREE.Mesh(bodyGeom, bodyMat);
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  const lidGeom = new THREE.BoxGeometry(1.0, 0.15, 0.4);
  const lidMat = new THREE.MeshStandardMaterial({ color: 0x165c38, metalness: 0.2, roughness: 0.5 });
  const lid = new THREE.Mesh(lidGeom, lidMat);
  lid.position.y = 0.45;
  lid.castShadow = true;
  group.add(lid);

  const panelGeom = new THREE.BoxGeometry(0.7, 0.35, 0.05);
  const panelMat = new THREE.MeshStandardMaterial({ color: 0x0d0d0d, metalness: 0.3, roughness: 0.4 });
  const panel = new THREE.Mesh(panelGeom, panelMat);
  panel.position.set(0, 0.1, 0.28);
  panel.castShadow = true;
  group.add(panel);

  const screenGeom = new THREE.PlaneGeometry(0.5, 0.25);
  const screenMat = new THREE.MeshBasicMaterial({ color: 0x2d9d5f, transparent: true, opacity: 0.6 });
  const screen = new THREE.Mesh(screenGeom, screenMat);
  screen.position.set(0, 0.1, 0.305);
  group.add(screen);

  const reservoirGeom = new THREE.CylinderGeometry(0.2, 0.22, 0.3, 16);
  const reservoirMat = new THREE.MeshStandardMaterial({
    color: 0x87ceeb,
    metalness: 0.1,
    roughness: 0.5,
    transparent: true,
    opacity: 0.85,
  });
  const reservoir = new THREE.Mesh(reservoirGeom, reservoirMat);
  reservoir.position.set(0, 0.2, -0.2);
  reservoir.castShadow = true;
  group.add(reservoir);

  const trayGeom = new THREE.BoxGeometry(0.6, 0.06, 0.25);
  const trayMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.4, roughness: 0.5 });
  const tray = new THREE.Mesh(trayGeom, trayMat);
  tray.position.set(0, -0.35, 0.35);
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
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(2.5, 1.5, 2.5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setClearColor(0xf6f2e9, 1);
    container.appendChild(renderer.domElement);

    const deviceGroup = new THREE.Group();
    createDeviceModel(deviceGroup);
    scene.add(deviceGroup);

    const ambient = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambient);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.2);
    dirLight.position.set(5, 5, 5);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 1024;
    dirLight.shadow.mapSize.height = 1024;
    scene.add(dirLight);

    const pointLight = new THREE.PointLight(0xd4af37, 0.4);
    pointLight.position.set(-3, 2, 2);
    scene.add(pointLight);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableZoom = true;
    controls.minDistance = 2;
    controls.maxDistance = 6;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.8;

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
