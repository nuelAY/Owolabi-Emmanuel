"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

type SceneStyle = "hero" | "experience" | "projects" | "archive";

interface ThreeAccentSceneProps {
  variant: SceneStyle;
  className?: string;
}

const ThreeAccentScene: React.FC<ThreeAccentSceneProps> = ({ variant, className = "" }) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const [webglAvailable, setWebglAvailable] = useState(true);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch (error) {
      console.error("Unable to initialize the Three.js accent scene.", error);
      setWebglAvailable(false);
      return;
    }

    setWebglAvailable(true);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setClearColor(0x000000, 0);
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.z = 4.2;

    const objectGroup = new THREE.Group();
    scene.add(objectGroup);

    const rootStyles = getComputedStyle(document.documentElement);
    const accent = new THREE.Color(rootStyles.getPropertyValue("--accent").trim() || "#d5ff70");
    const muted = new THREE.Color(rootStyles.getPropertyValue("--muted").trim() || "#aaa69a");

    const wireMaterial = new THREE.MeshBasicMaterial({
      color: accent,
      wireframe: true,
      transparent: true,
      opacity: 0.72,
    });
    const lineMaterial = new THREE.LineBasicMaterial({
      color: muted,
      transparent: true,
      opacity: 0.22,
    });

    let geometry: THREE.BufferGeometry;
    if (variant === "experience" || variant === "hero") {
      geometry = new THREE.IcosahedronGeometry(1.05, 1);
    } else if (variant === "projects") {
      geometry = new THREE.TorusKnotGeometry(0.7, 0.23, 96, 10, 2, 3);
    } else {
      geometry = new THREE.OctahedronGeometry(1.05, 1);
    }

    const mesh = new THREE.Mesh(geometry, wireMaterial);
    objectGroup.add(mesh);

    const orbitGeometry = new THREE.BufferGeometry();
    const orbitPoints: THREE.Vector3[] = [];
    for (let index = 0; index <= 96; index += 1) {
      const angle = (index / 96) * Math.PI * 2;
      orbitPoints.push(new THREE.Vector3(Math.cos(angle) * 1.5, Math.sin(angle) * 0.58, 0));
    }
    orbitGeometry.setFromPoints(orbitPoints);
    const orbit = new THREE.LineLoop(orbitGeometry, lineMaterial);
    orbit.rotation.set(0.7, 0.3, variant === "archive" ? 0.8 : -0.5);
    objectGroup.add(orbit);

    const nodes: THREE.Mesh[] = [];
    const nodeGeometry = new THREE.SphereGeometry(0.045, 8, 8);
    const nodeMaterial = new THREE.MeshBasicMaterial({ color: accent });
    for (let index = 0; index < 5; index += 1) {
      const node = new THREE.Mesh(nodeGeometry, nodeMaterial);
      node.userData.phase = (index / 5) * Math.PI * 2;
      nodes.push(node);
      objectGroup.add(node);
    }

    const particles: number[] = [];
    for (let index = 0; index < 90; index += 1) {
      const angle = index * 2.39996;
      const radius = 1.35 + (index % 13) * 0.045;
      particles.push(
        Math.cos(angle) * radius,
        Math.sin(angle * 1.37) * radius * 0.55,
        Math.sin(angle) * radius * 0.6,
      );
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute("position", new THREE.Float32BufferAttribute(particles, 3));
    const particleMaterial = new THREE.PointsMaterial({
      color: muted,
      size: 0.018,
      transparent: true,
      opacity: 0.58,
      sizeAttenuation: true,
    });
    const starField = new THREE.Points(particleGeometry, particleMaterial);
    objectGroup.add(starField);

    const resizeObserver = new ResizeObserver(() => {
      const { width, height } = host.getBoundingClientRect();
      if (!width || !height) return;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        renderer.render(scene, camera);
      }
    });
    resizeObserver.observe(host);

    const updateThemeColors = () => {
      const updatedStyles = getComputedStyle(document.documentElement);
      const accentColor = updatedStyles.getPropertyValue("--accent").trim() || "#d5ff70";
      const mutedColor = updatedStyles.getPropertyValue("--muted").trim() || "#aaa69a";
      wireMaterial.color.set(accentColor);
      nodeMaterial.color.set(accentColor);
      lineMaterial.color.set(mutedColor);
      particleMaterial.color.set(mutedColor);
      renderer.render(scene, camera);
    };

    const themeObserver = new MutationObserver(updateThemeColors);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    window.addEventListener("portfolio-theme-change", updateThemeColors);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frameId = 0;
    const pointerTarget = new THREE.Vector2();
    let clickSpin = 0;
    nodes.forEach((node) => {
      const angle = node.userData.phase;
      node.position.set(Math.cos(angle) * 1.5, Math.sin(angle) * 0.58, 0);
    });

    const onPointerMove = (event: PointerEvent) => {
      const bounds = host.getBoundingClientRect();
      pointerTarget.set(
        ((event.clientX - bounds.left) / bounds.width) * 2 - 1,
        ((event.clientY - bounds.top) / bounds.height) * 2 - 1,
      );
    };
    const onPointerLeave = () => pointerTarget.set(0, 0);
    const onPointerDown = () => {
      clickSpin = 1;
    };

    if (!reducedMotion) {
      host.addEventListener("pointermove", onPointerMove);
      host.addEventListener("pointerleave", onPointerLeave);
      host.addEventListener("pointerdown", onPointerDown);
    }

    const animate = (time: number) => {
      frameId = window.requestAnimationFrame(animate);
      if (!reducedMotion) {
        const elapsed = time * 0.0002;
        objectGroup.rotation.y += (elapsed + pointerTarget.x * 0.38 + clickSpin - objectGroup.rotation.y) * 0.06;
        objectGroup.rotation.x += (pointerTarget.y * 0.32 + Math.sin(elapsed * 0.8) * 0.08 - objectGroup.rotation.x) * 0.06;
        orbit.rotation.z += 0.0008;
        clickSpin *= 0.92;
        nodes.forEach((node) => {
          const angle = elapsed * 2 + node.userData.phase;
          node.position.set(Math.cos(angle) * 1.5, Math.sin(angle) * 0.58, 0);
        });
      }
      renderer.render(scene, camera);
    };
    if (reducedMotion) {
      renderer.render(scene, camera);
    } else {
      frameId = window.requestAnimationFrame(animate);
    }

    return () => {
      window.cancelAnimationFrame(frameId);
      host.removeEventListener("pointermove", onPointerMove);
      host.removeEventListener("pointerleave", onPointerLeave);
      host.removeEventListener("pointerdown", onPointerDown);
      resizeObserver.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("portfolio-theme-change", updateThemeColors);
      geometry.dispose();
      orbitGeometry.dispose();
      nodeGeometry.dispose();
      particleGeometry.dispose();
      wireMaterial.dispose();
      lineMaterial.dispose();
      nodeMaterial.dispose();
      particleMaterial.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [variant]);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className={`pointer-events-auto cursor-grab touch-pan-y active:cursor-grabbing ${className}`}
      data-webgl={webglAvailable ? "available" : "unavailable"}
    />
  );
};

export default ThreeAccentScene;
