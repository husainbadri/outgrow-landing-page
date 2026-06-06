// Instanced grass/petal vertex shader with simplex noise wind
// All animation runs GPU-side — zero CPU per-frame cost

precision highp float;

// Attributes from InstancedBufferGeometry
attribute vec3 instanceOffset;   // XZ position + Y base height
attribute float instanceScale;   // random per-instance scale
attribute float instancePhase;   // random phase offset for wind

// Uniforms
uniform float uTime;
uniform float uScrollProgress;   // 0..1
uniform vec3 uColorA;            // start color
uniform vec3 uColorB;            // mid color
uniform vec3 uColorC;            // end color
uniform float uWindStrength;
uniform vec3 uCameraTarget;

varying vec3 vColor;
varying float vFogFactor;
varying float vHeightNorm;

// ─── Simplex noise helpers ─────────────────────────
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec3 permute(vec3 x) { return mod289(((x*34.0)+1.0)*x); }

float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                     -0.577350269189626, 0.024390243902439);
  vec2 i  = floor(v + dot(v, C.yy));
  vec2 x0 = v -   i + dot(i, C.xx);
  vec2 i1;
  i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod289(i);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0))
                           + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy),
                           dot(x12.zw,x12.zw)), 0.0);
  m = m*m;
  m = m*m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
  vec3 g;
  g.x  = a0.x  * x0.x  + h.x  * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

void main() {
  // Base position from geometry
  vec3 pos = position;

  // Height normalization (0 at base, 1 at tip)
  vHeightNorm = clamp(pos.y, 0.0, 1.0);

  // Wind displacement — only affects upper portions
  float windInfluence = vHeightNorm * vHeightNorm; // quadratic bend
  float noiseVal = snoise(vec2(
    instanceOffset.x * 0.08 + uTime * 0.4 + instancePhase,
    instanceOffset.z * 0.08 + uTime * 0.3
  ));
  float noiseVal2 = snoise(vec2(
    instanceOffset.x * 0.15 + uTime * 0.7 + instancePhase * 2.0,
    instanceOffset.z * 0.15 + uTime * 0.5
  )) * 0.3;

  pos.x += (noiseVal + noiseVal2) * windInfluence * uWindStrength * instanceScale;
  pos.z += (noiseVal * 0.6 + noiseVal2 * 0.4) * windInfluence * uWindStrength * instanceScale * 0.7;

  // Apply instance transform
  pos *= instanceScale;
  pos += instanceOffset;

  // Color interpolation based on scroll
  float t = uScrollProgress;
  if (t < 0.5) {
    vColor = mix(uColorA, uColorB, t * 2.0);
  } else {
    vColor = mix(uColorB, uColorC, (t - 0.5) * 2.0);
  }

  // Subtle per-instance color variation
  float colorNoise = snoise(instanceOffset.xz * 0.05) * 0.15;
  vColor += colorNoise;

  // Height-based brightness (tips are brighter/glowing)
  vColor *= 0.6 + vHeightNorm * 0.6;

  // Distance fog
  vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
  float dist = length(mvPosition.xyz);
  vFogFactor = smoothstep(5.0, 60.0, dist);

  gl_Position = projectionMatrix * mvPosition;
}
