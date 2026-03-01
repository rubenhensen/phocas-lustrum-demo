export const vertexShader = /* glsl */ `
uniform float uTime;
uniform vec2 uMouse;
uniform float uMouseStrength;
uniform float uMouseMode; // 0.0 = tight, 1.0 = disjointed
uniform vec2 uResolution;
uniform float uDpr;

attribute float aSize;
attribute float aPhase;
attribute float aSpeed;
attribute float aBrightness;
attribute float aLayer;

varying float vAlpha;
varying float vColorMix;
varying float vBrightness;
varying float vDistToMouse;

#define PI 3.14159265359

float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
    float value = 0.0;
    float amp = 0.5;
    for (int i = 0; i < 4; i++) {
        value += amp * noise(p);
        p *= 2.0;
        amp *= 0.5;
    }
    return value;
}

void main() {
    vec3 pos = position;
    float t = uTime * aSpeed;
    float layerOffset = aLayer * 100.0;

    // === FLOWING WATER CURRENTS ===
    vec2 flowUV = pos.xy * 0.001 + uTime * 0.03;
    float flowAngle = fbm(flowUV + layerOffset) * PI * 2.0;
    float flowStrength = 15.0 + 10.0 * aLayer;
    pos.x += sin(flowAngle) * flowStrength * sin(t * 0.3 + aPhase);
    pos.y += cos(flowAngle) * flowStrength * cos(t * 0.25 + aPhase);

    // === WAVE MOTION ===
    float wave1 = sin(pos.x * 0.004 + uTime * 0.8 + aPhase) * 20.0;
    float wave2 = cos(pos.y * 0.003 + uTime * 0.6 + aPhase * 1.3) * 15.0;
    float wave3 = sin((pos.x * 0.7 + pos.y * 0.7) * 0.003 + uTime * 0.5) * 12.0;
    float wave4 = sin(pos.x * 0.015 + uTime * 2.0 + aPhase * 2.0) * 3.0;
    float wave5 = cos(pos.y * 0.012 + uTime * 1.8 + aPhase * 1.7) * 3.0;

    pos.x += (wave2 + wave4) * 0.4;
    pos.y += (wave1 + wave3 + wave5) * 0.4;

    // === MOUSE INTERACTION ===
    vec2 mouseWorld = uMouse * uResolution * 0.5;
    vec2 diff = pos.xy - mouseWorld;
    float dist = length(diff);
    vec2 pushDir = normalize(diff + vec2(0.001));

    // --- MODE A: Tight follow, subtle ---
    // Small radius, gentle parting, like a fingertip on still water
    float tightRadius = 120.0;
    float tightRepulsion = smoothstep(tightRadius, 0.0, dist);
    tightRepulsion = tightRepulsion * tightRepulsion; // quadratic falloff — very soft edge
    float tightForce = tightRepulsion * 35.0 * uMouseStrength;
    // Subtle warmth glow right at cursor
    float tightGlow = smoothstep(tightRadius * 1.0, 0.0, dist) * 0.25 * uMouseStrength;

    // --- MODE B: Disjointed & ambient ---
    // Huge soft radius, very gentle. Feels like a broad current shift.
    float ambientRadius = 500.0;
    float ambientRepulsion = smoothstep(ambientRadius, ambientRadius * 0.15, dist);
    float ambientForce = ambientRepulsion * 18.0 * uMouseStrength;
    // Broad slow wave that emanates from influence zone
    float ambientWave = sin(dist * 0.008 - uTime * 1.2) * smoothstep(ambientRadius * 1.5, 0.0, dist) * 10.0 * uMouseStrength;
    // Gentle warmth spread across a huge area
    float ambientGlow = smoothstep(ambientRadius * 1.3, ambientRadius * 0.1, dist) * 0.12 * uMouseStrength;

    // Blend modes
    float mA = 1.0 - uMouseMode; // tight weight
    float mB = uMouseMode;       // disjointed weight

    pos.xy += pushDir * (tightForce * mA + ambientForce * mB);
    pos.xy += pushDir * ambientWave * mB;

    float mouseGlow = tightGlow * mA + ambientGlow * mB;

    // === ORBITAL DRIFT ===
    pos.x += sin(uTime * 0.15 + aPhase * 3.0) * 8.0 * aLayer;
    pos.y += cos(uTime * 0.12 + aPhase * 2.5) * 6.0 * aLayer;

    // === VARYINGS ===
    float breathe = sin(uTime * (0.5 + aSpeed * 0.3) + aPhase) * 0.5 + 0.5;
    float waveGlow = (wave1 + wave2) * 0.01 + 0.5;
    vAlpha = mix(0.15, 0.85, breathe * waveGlow) * aBrightness;

    vAlpha = min(vAlpha + mouseGlow, 1.0);
    vDistToMouse = mouseGlow;

    vColorMix = fbm(pos.xy * 0.002 + uTime * 0.05 + aPhase);
    vBrightness = aBrightness;

    // Sparkle
    float sparkle = step(0.997, hash(vec2(aPhase * 100.0, floor(uTime * 3.0))));
    vAlpha = max(vAlpha, sparkle * 1.0);
    vBrightness = max(vBrightness, sparkle);

    // === SIZE ===
    float sizeBase = aSize * (1.0 + aLayer * 0.5);
    // Subtle size increase near mouse — blended per mode
    float tightSizeBump = smoothstep(tightRadius, 0.0, dist) * 0.4 * uMouseStrength;
    float ambientSizeBump = smoothstep(ambientRadius, ambientRadius * 0.3, dist) * 0.2 * uMouseStrength;
    sizeBase *= 1.0 + (tightSizeBump * mA + ambientSizeBump * mB);
    sizeBase *= 1.0 + sparkle * 2.0;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = sizeBase * uDpr * (300.0 / -mvPosition.z);
    gl_PointSize = min(gl_PointSize, 40.0 * uDpr);
    gl_Position = projectionMatrix * mvPosition;
}
`;

export const fragmentShader = /* glsl */ `
varying float vAlpha;
varying float vColorMix;
varying float vBrightness;
varying float vDistToMouse;

void main() {
    vec2 center = gl_PointCoord - vec2(0.5);
    float dist = length(center);
    if (dist > 0.5) discard;

    float alpha = smoothstep(0.5, 0.0, dist);
    alpha = mix(alpha * alpha, alpha, 0.5) * vAlpha;

    vec3 gold     = vec3(0.961, 0.773, 0.259);
    vec3 amber    = vec3(0.949, 0.631, 0.329);
    vec3 sunset   = vec3(0.910, 0.435, 0.227);
    vec3 white    = vec3(1.0, 0.97, 0.92);
    vec3 canalBlue = vec3(0.180, 0.420, 0.541);

    vec3 color;
    if (vColorMix < 0.3) {
        color = mix(gold, amber, vColorMix / 0.3);
    } else if (vColorMix < 0.6) {
        color = mix(amber, sunset, (vColorMix - 0.3) / 0.3);
    } else if (vColorMix < 0.8) {
        color = mix(sunset, gold, (vColorMix - 0.6) / 0.2);
    } else {
        color = mix(gold, white, (vColorMix - 0.8) / 0.2);
    }

    color = mix(color, white, vBrightness * 0.4);

    // Subtle warmth near mouse
    vec3 mouseColor = mix(white, gold, 0.4);
    color = mix(color, mouseColor, vDistToMouse * 0.5);

    color = mix(color, mix(color, canalBlue, 0.15), (1.0 - vBrightness) * 0.3);

    gl_FragColor = vec4(color, alpha);
}
`;
