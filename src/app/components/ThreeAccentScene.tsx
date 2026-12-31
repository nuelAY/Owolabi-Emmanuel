"use client";

import { useEffect, useRef, useState } from "react";

type SceneStyle = "hero" | "experience" | "projects" | "archive";
type ThreeModule = typeof import("three");

interface ThreeAccentSceneProps {
  variant: SceneStyle;
  className?: string;
}

const ThreeAccentScene: React.FC<ThreeAccentSceneProps> = ({
  variant,
  className = "",
}) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const [webglAvailable, setWebglAvailable] = useState(true);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let disposed = false;
    let isIntersecting = false;
    let isInitializing = false;
    let setSceneVisibility: ((visible: boolean) => void) | undefined;
    let disposeScene: (() => void) | undefined;

    const initializeScene = async () => {
      isInitializing = true;

      let THREE: ThreeModule;
      try {
        THREE = await import("three");
      } catch (error) {
        if (!disposed) {
          console.error("Unable to load the Three.js accent scene.", error);
          setWebglAvailable(false);
        }
        isInitializing = false;
        return;
      }

      if (disposed || !isIntersecting) {
        isInitializing = false;
        return;
      }

      let renderer: InstanceType<ThreeModule["WebGLRenderer"]>;
      try {
        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      } catch (error) {
        console.error("Unable to initialize the Three.js accent scene.", error);
        setWebglAvailable(false);
        isInitializing = false;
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
      const accent = new THREE.Color(
        rootStyles.getPropertyValue("--accent").trim() || "#d5ff70",
      );
      const muted = new THREE.Color(
        rootStyles.getPropertyValue("--muted").trim() || "#aaa69a",
      );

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

      let geometry: import("three").BufferGeometry;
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
      const orbitPoints: import("three").Vector3[] = [];
      for (let index = 0; index <= 96; index += 1) {
        const angle = (index / 96) * Math.PI * 2;
        orbitPoints.push(
          new THREE.Vector3(Math.cos(angle) * 1.5, Math.sin(angle) * 0.58, 0),
        );
      }
      orbitGeometry.setFromPoints(orbitPoints);
      const orbit = new THREE.LineLoop(orbitGeometry, lineMaterial);
      orbit.rotation.set(0.7, 0.3, variant === "archive" ? 0.8 : -0.5);
      objectGroup.add(orbit);

      const nodes: import("three").Mesh[] = [];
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
      particleGeometry.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(particles, 3),
      );
      const particleMaterial = new THREE.PointsMaterial({
        color: muted,
        size: 0.018,
        transparent: true,
        opacity: 0.58,
        sizeAttenuation: true,
      });
      const starField = new THREE.Points(particleGeometry, particleMaterial);
      objectGroup.add(starField);

      let frameId = 0;
      let clickSpin = 0;
      const pointerTarget = new THREE.Vector2();
      const motionPreference = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      );

      const stopAnimation = () => {
        if (frameId) {
          window.cancelAnimationFrame(frameId);
          frameId = 0;
        }
      };

      const animate = (time: number) => {
        frameId = 0;
        if (!isIntersecting || document.hidden || motionPreference.matches) return;

        const elapsed = time * 0.0002;
        objectGroup.rotation.y +=
          (elapsed +
            pointerTarget.x * 0.38 +
            clickSpin -
            objectGroup.rotation.y) *
          0.06;
        objectGroup.rotation.x +=
          (pointerTarget.y * 0.32 +
            Math.sin(elapsed * 0.8) * 0.08 -
            objectGroup.rotation.x) *
          0.06;
        orbit.rotation.z += 0.0008;
        clickSpin *= 0.92;
        nodes.forEach((node) => {
          const angle = elapsed * 2 + node.userData.phase;
          node.position.set(Math.cos(angle) * 1.5, Math.sin(angle) * 0.58, 0);
        });

        renderer.render(scene, camera);
        frameId = window.requestAnimationFrame(animate);
      };

      const setVisible = (visible: boolean) => {
        if (!visible || document.hidden) {
          stopAnimation();
          return;
        }

        if (motionPreference.matches) {
          renderer.render(scene, camera);
        } else if (!frameId) {
          frameId = window.requestAnimationFrame(animate);
        }
      };
      setSceneVisibility = setVisible;

      const resizeRenderer = () => {
        const { width, height } = host.getBoundingClientRect();
        if (!width || !height) return;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height, false);
        if (motionPreference.matches && isIntersecting) {
          renderer.render(scene, camera);
        }
      };
      const resizeObserver = new ResizeObserver(resizeRenderer);
      resizeObserver.observe(host);
      resizeRenderer();

      const updateThemeColors = () => {
        const updatedStyles = getComputedStyle(document.documentElement);
        wireMaterial.color.set(
          updatedStyles.getPropertyValue("--accent").trim() || "#d5ff70",
        );
        nodeMaterial.color.set(
          updatedStyles.getPropertyValue("--accent").trim() || "#d5ff70",
        );
        lineMaterial.color.set(
          updatedStyles.getPropertyValue("--muted").trim() || "#aaa69a",
        );
        particleMaterial.color.set(
          updatedStyles.getPropertyValue("--muted").trim() || "#aaa69a",
        );
        if (isIntersecting) renderer.render(scene, camera);
      };

      const themeObserver = new MutationObserver(updateThemeColors);
      themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["data-theme"],
      });
      window.addEventListener("portfolio-theme-change", updateThemeColors);

      const onPointerMove = (event: PointerEvent) => {
        const bounds = host.getBoundingClientRect();
        if (!bounds.width || !bounds.height) return;
        pointerTarget.set(
          ((event.clientX - bounds.left) / bounds.width) * 2 - 1,
          ((event.clientY - bounds.top) / bounds.height) * 2 - 1,
        );
      };
      const onPointerLeave = () => pointerTarget.set(0, 0);
      const onPointerDown = () => {
        clickSpin = 1;
      };
      const onMotionPreferenceChange = () => setVisible(isIntersecting);
      const onDocumentVisibilityChange = () => setVisible(isIntersecting);

      host.addEventListener("pointermove", onPointerMove);
      host.addEventListener("pointerleave", onPointerLeave);
      host.addEventListener("pointerdown", onPointerDown);
      motionPreference.addEventListener("change", onMotionPreferenceChange);
      document.addEventListener(
        "visibilitychange",
        onDocumentVisibilityChange,
      );
      setVisible(isIntersecting);

      disposeScene = () => {
        stopAnimation();
        host.removeEventListener("pointermove", onPointerMove);
        host.removeEventListener("pointerleave", onPointerLeave);
        host.removeEventListener("pointerdown", onPointerDown);
        motionPreference.removeEventListener(
          "change",
          onMotionPreferenceChange,
        );
        document.removeEventListener(
          "visibilitychange",
          onDocumentVisibilityChange,
        );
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
      isInitializing = false;
    };

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isIntersecting = entry.isIntersecting;
        if (!isIntersecting) {
          setSceneVisibility?.(false);
          return;
        }
        if (setSceneVisibility) {
          setSceneVisibility(true);
        } else if (!isInitializing) {
          void initializeScene();
        }
      },
      { rootMargin: "120px" },
    );
    intersectionObserver.observe(host);

    return () => {
      disposed = true;
      intersectionObserver.disconnect();
      disposeScene?.();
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
