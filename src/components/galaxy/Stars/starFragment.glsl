varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vPosition;
uniform float uTime;
uniform vec3 uColor;
uniform float uIntensity;

void main() {
  // Fresnel effect for edge glow
  vec3 viewDirection = normalize(cameraPosition - vPosition);
  float fresnel = pow(1.0 - dot(vNormal, viewDirection), 3.0);
  
  // Outer glow and core intensity
  float core = 1.0 - length(vUv - 0.5) * 2.0;
  core = smoothstep(0.0, 0.8, core);
  
  // Dynamic brightness based on time and intensity
  float pulse = (sin(uTime * 2.5) * 0.5 + 0.5) * 0.2 + 0.8;
  vec3 finalColor = uColor * (core + fresnel * 2.0) * uIntensity * pulse;
  
  // Add some white "heat" to the core
  finalColor += vec3(1.0, 1.0, 0.9) * pow(core, 4.0) * 0.5;
  
  gl_FragColor = vec4(finalColor, 1.0);
}
