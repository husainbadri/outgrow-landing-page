// Fragment shader for instanced field
// Receives interpolated color from vertex shader
precision highp float;

varying vec3 vColor;
varying float vFogFactor;
varying float vHeightNorm;

uniform vec3 uFogColor;
uniform float uGlobalAlpha;

void main() {
  vec3 col = vColor;

  // Subtle glow at tips
  float tipGlow = smoothstep(0.7, 1.0, vHeightNorm) * 0.3;
  col += tipGlow;

  // Fog blend
  col = mix(col, uFogColor, vFogFactor);

  // Subtle alpha falloff at base for natural ground blend
  float baseAlpha = smoothstep(0.0, 0.15, vHeightNorm);

  gl_FragColor = vec4(col, baseAlpha * uGlobalAlpha);
}
