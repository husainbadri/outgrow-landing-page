"use client";

import { useEffect, useRef, useCallback } from "react";
import * as THREE from "three";

// Inline shaders to avoid file loading overhead
const VERT_SHADER = `
precision highp float;

attribute vec3 instanceOffset;
attribute float instanceScale;
attribute float instancePhase;

uniform float uTime;
uniform float uScrollProgress;
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uColorC;
uniform float uWindStrength;

varying vec3 vColor;
varying float vFogFactor;
varying float vHeightNorm;

vec3 mod289v3(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec2 mod289v2(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec3 permute(vec3 x) { return mod289v3(((x*34.0)+1.0)*x); }

float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                     -0.577350269189626, 0.024390243902439);
  vec2 i  = floor(v + dot(v, C.yy));
  vec2 x0 = v -   i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod289v2(i);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0))
                           + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy),
                           dot(x12.zw,x12.zw)), 0.0);
  m = m*m;
  m = m*m;
  vec3 x_ = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x_) - 0.5;
  vec3 ox = floor(x_ + 0.5);
  vec3 a0 = x_ - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
  vec3 g;
  g.x  = a0.x  * x0.x  + h.x  * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

void main() {
  vec3 pos = position;
  vHeightNorm = clamp(pos.y, 0.0, 1.0);

  float windInfluence = vHeightNorm * vHeightNorm;
  float n1 = snoise(vec2(
    instanceOffset.x * 0.08 + uTime * 0.4 + instancePhase,
    instanceOffset.z * 0.08 + uTime * 0.3
  ));
  float n2 = snoise(vec2(
    instanceOffset.x * 0.15 + uTime * 0.7 + instancePhase * 2.0,
    instanceOffset.z * 0.15 + uTime * 0.5
  )) * 0.3;

  pos.x += (n1 + n2) * windInfluence * uWindStrength * instanceScale;
  pos.z += (n1 * 0.6 + n2 * 0.4) * windInfluence * uWindStrength * instanceScale * 0.7;

  pos *= instanceScale;
  pos += instanceOffset;

  float t = uScrollProgress;
  if (t < 0.5) {
    vColor = mix(uColorA, uColorB, t * 2.0);
  } else {
    vColor = mix(uColorB, uColorC, (t - 0.5) * 2.0);
  }

  float colorNoise = snoise(instanceOffset.xz * 0.05) * 0.15;
  vColor += colorNoise;
  vColor *= 0.6 + vHeightNorm * 0.6;

  vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
  float dist = length(mvPosition.xyz);
  vFogFactor = smoothstep(5.0, 55.0, dist);

  gl_Position = projectionMatrix * mvPosition;
}
`;

const FRAG_SHADER = `
precision highp float;

varying vec3 vColor;
varying float vFogFactor;
varying float vHeightNorm;

uniform vec3 uFogColor;
uniform float uGlobalAlpha;

void main() {
  vec3 col = vColor;
  float tipGlow = smoothstep(0.7, 1.0, vHeightNorm) * 0.3;
  col += tipGlow;
  col = mix(col, uFogColor, vFogFactor);
  float baseAlpha = smoothstep(0.0, 0.15, vHeightNorm);
  gl_FragColor = vec4(col, baseAlpha * uGlobalAlpha);
}
`;

const INSTANCE_COUNT = 1800;

interface WebGLCanvasProps {
  scrollProgress: number;
  mouseX: number;
  mouseY: number;
}

export default function WebGLCanvas({
  scrollProgress,
  mouseX,
  mouseY,
}: WebGLCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const uniformsRef = useRef<Record<string, THREE.IUniform> | null>(null);
  const rafRef = useRef<number>(0);
  const clockRef = useRef(new THREE.Clock());

  // Store latest props in refs for the animation loop
  const scrollRef = useRef(scrollProgress);
  const mouseXRef = useRef(mouseX);
  const mouseYRef = useRef(mouseY);

  scrollRef.current = scrollProgress;
  mouseXRef.current = mouseX;
  mouseYRef.current = mouseY;

  const createBladeGeometry = useCallback(() => {
    // Low-poly tapered blade: ~20 polygons
    const vertices: number[] = [];
    const segments = 5;
    const widthBase = 0.04;

    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const y = t;
      const w = widthBase * (1 - t * t); // tapers to tip

      vertices.push(-w, y, 0);
      vertices.push(w, y, 0);
    }

    const indices: number[] = [];
    for (let i = 0; i < segments; i++) {
      const a = i * 2;
      const b = i * 2 + 1;
      const c = (i + 1) * 2;
      const d = (i + 1) * 2 + 1;
      indices.push(a, b, c);
      indices.push(b, d, c);
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(vertices, 3)
    );
    geom.setIndex(indices);
    return geom;
  }, []);

  useEffect(() => {
    // Guard against initializing Three.js on mobile viewports
    if (window.innerWidth < 768) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    // ─── Renderer ───────────────────────────
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: false,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setClearColor(0x000000, 0);
    rendererRef.current = renderer;

    // ─── Scene ──────────────────────────────
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // ─── Camera ─────────────────────────────
    const camera = new THREE.PerspectiveCamera(
      55,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 4, 18);
    camera.lookAt(0, 1, 0);
    cameraRef.current = camera;

    // ─── Instanced blade geometry ───────────
    const baseGeom = createBladeGeometry();

    const offsets = new Float32Array(INSTANCE_COUNT * 3);
    const scales = new Float32Array(INSTANCE_COUNT);
    const phases = new Float32Array(INSTANCE_COUNT);

    for (let i = 0; i < INSTANCE_COUNT; i++) {
      // Distribute in a wide elliptical field
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.sqrt(Math.random()) * 30;
      offsets[i * 3] = Math.cos(angle) * radius; // x
      offsets[i * 3 + 1] = 0; // y (ground)
      offsets[i * 3 + 2] = Math.sin(angle) * radius - 5; // z (in front of camera)

      scales[i] = 0.6 + Math.random() * 1.8;
      phases[i] = Math.random() * Math.PI * 2;
    }

    const instancedGeom = baseGeom.clone();
    instancedGeom.setAttribute(
      "instanceOffset",
      new THREE.InstancedBufferAttribute(offsets, 3)
    );
    instancedGeom.setAttribute(
      "instanceScale",
      new THREE.InstancedBufferAttribute(scales, 1)
    );
    instancedGeom.setAttribute(
      "instancePhase",
      new THREE.InstancedBufferAttribute(phases, 1)
    );

    const uniforms: Record<string, THREE.IUniform> = {
      uTime: { value: 0 },
      uScrollProgress: { value: 0 },
      uColorA: { value: new THREE.Color(0.91, 0.77, 0.28) }, // Yellow
      uColorB: { value: new THREE.Color(0.91, 0.48, 0.55) }, // Rose Pink
      uColorC: { value: new THREE.Color(0.16, 0.48, 0.37) }, // Dark Green-Cyan
      uWindStrength: { value: 0.8 },
      uFogColor: { value: new THREE.Color(0.043, 0.043, 0.043) }, // #0B0B0B
      uGlobalAlpha: { value: 1.0 },
    };
    uniformsRef.current = uniforms;

    const material = new THREE.ShaderMaterial({
      vertexShader: VERT_SHADER,
      fragmentShader: FRAG_SHADER,
      uniforms,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    });

    const mesh = new THREE.InstancedMesh(
      instancedGeom,
      material,
      INSTANCE_COUNT
    );
    mesh.frustumCulled = false;
    scene.add(mesh);

    // ─── Animation loop ─────────────────────
    const animate = () => {
      rafRef.current = requestAnimationFrame(animate);
      const elapsed = clockRef.current.getElapsedTime();

      // Update uniforms
      uniforms.uTime.value = elapsed;
      uniforms.uScrollProgress.value = scrollRef.current;

      // Camera path: fly forward + dip as scroll progresses
      const sp = scrollRef.current;
      camera.position.x = mouseXRef.current * 1.5;
      camera.position.y = 4 - sp * 2.5 + mouseYRef.current * 0.3;
      camera.position.z = 18 - sp * 14;
      camera.lookAt(
        mouseXRef.current * 0.5,
        1 - sp * 1.5,
        -5 - sp * 10
      );

      // Fade field out in final section
      if (sp > 0.75) {
        uniforms.uGlobalAlpha.value = 1 - (sp - 0.75) * 4;
      } else {
        uniforms.uGlobalAlpha.value = 1;
      }

      renderer.render(scene, camera);
    };
    animate();

    // ─── Resize handler ─────────────────────
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
      scene.clear();
    };
  }, [createBladeGeometry]);

  return <canvas ref={canvasRef} id="webgl-canvas" />;
}
