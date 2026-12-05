export const portraitVertexShader = /* glsl */ `
  uniform sampler2D uDepthMap;
  uniform float uDisplacementScale;
  uniform float uTime;

  varying vec2 vUv;
  varying float vDepth;
  varying vec3 vViewNormal;
  varying vec3 vWorldPos;

  void main() {
    vUv = uv;
    float rawDepth = texture2D(uDepthMap, uv).r;
    vDepth = rawDepth;

    // Gentle organic studio breathing micro-lift
    float breath = sin(uTime * 1.35) * 0.006;

    // Volumetric Z displacement from anatomical depth map
    vec3 displaced = position;
    displaced.z += rawDepth * uDisplacementScale + breath * rawDepth;

    // Subtle edge taper so silhouette perimeter recedes softly into space
    float edgeTaper = smoothstep(0.0, 0.16, rawDepth);
    displaced.z -= (1.0 - edgeTaper) * 0.05;

    // Finite-difference surface normal for studio rim lighting
    float texel = 1.0 / 512.0;
    float dL = texture2D(uDepthMap, uv - vec2(texel, 0.0)).r;
    float dR = texture2D(uDepthMap, uv + vec2(texel, 0.0)).r;
    float dD = texture2D(uDepthMap, uv - vec2(0.0, texel)).r;
    float dU = texture2D(uDepthMap, uv + vec2(0.0, texel)).r;

    vec3 localNormal = normalize(vec3((dL - dR) * 2.1, (dD - dU) * 2.1, 0.68));
    vViewNormal = normalize(normalMatrix * localNormal);

    vec4 worldPosition = modelMatrix * vec4(displaced, 1.0);
    vWorldPos = worldPosition.xyz;

    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

export const portraitFragmentShader = /* glsl */ `
  uniform sampler2D uTexA;
  uniform sampler2D uTexB;
  uniform float uBlend;
  uniform float uYaw;
  uniform float uLightShift;
  uniform float uOpacity;
  uniform float uBottomFade;

  varying vec2 vUv;
  varying float vDepth;
  varying vec3 vViewNormal;
  varying vec3 vWorldPos;

  void main() {
    vec4 texA = texture2D(uTexA, vUv);
    vec4 texB = texture2D(uTexB, vUv);

    // Premultiplied alpha-safe angular blend prevents dark ghosting halos on transparent edges
    vec3 premulA = texA.rgb * texA.a;
    vec3 premulB = texB.rgb * texB.a;
    float outAlpha = mix(texA.a, texB.a, uBlend);

    if (outAlpha < 0.02) discard;

    vec3 baseColor = mix(premulA, premulB, uBlend) / max(outAlpha, 0.001);

    vec3 N = normalize(vViewNormal);
    vec3 V = normalize(cameraPosition - vWorldPos);

    // Directional studio key light + edge rim light responding to angle
    vec3 keyDir = normalize(vec3(-0.32 + uLightShift * 0.5, 0.58, 0.92));
    float keyLight = clamp(dot(N, keyDir), 0.0, 1.0);
    float fresnel = pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 2.5);

    vec3 color = baseColor * (0.94 + 0.12 * keyLight);
    color += vec3(0.92, 0.95, 1.0) * fresnel * (0.14 + abs(uYaw) * 0.18);

    float bottomMask = mix(1.0, smoothstep(0.0, 0.14, vUv.y), uBottomFade);
    gl_FragColor = vec4(color, outAlpha * bottomMask * uOpacity);
  }
`;
