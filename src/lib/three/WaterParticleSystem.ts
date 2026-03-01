import * as THREE from 'three';
import { vertexShader, fragmentShader } from './shaderMaterials';

export interface ParticleSystemOptions {
	count: number;
	width: number;
	height: number;
	dpr: number;
}

export function createParticleSystem(options: ParticleSystemOptions) {
	const { count, width, height, dpr } = options;

	const geometry = new THREE.BufferGeometry();
	const positions = new Float32Array(count * 3);
	const sizes = new Float32Array(count);
	const phases = new Float32Array(count);
	const speeds = new Float32Array(count);
	const brightnesses = new Float32Array(count);
	const layers = new Float32Array(count);

	for (let i = 0; i < count; i++) {
		// Distribute particles with slight center density bias
		const angle = Math.random() * Math.PI * 2;
		const radius = Math.pow(Math.random(), 0.7); // slight center bias
		positions[i * 3] = Math.cos(angle) * radius * width * 0.6;
		positions[i * 3 + 1] = Math.sin(angle) * radius * height * 0.6;
		positions[i * 3 + 2] = 0;

		// Varied sizes: many tiny, some medium, few large
		const sizeRoll = Math.random();
		if (sizeRoll < 0.6) {
			sizes[i] = Math.random() * 1.5 + 0.5; // tiny
		} else if (sizeRoll < 0.9) {
			sizes[i] = Math.random() * 3 + 2; // medium
		} else {
			sizes[i] = Math.random() * 5 + 3.5; // large glowy
		}

		phases[i] = Math.random() * Math.PI * 2;
		speeds[i] = 0.5 + Math.random() * 1.5;

		// Brightness: most particles dim, some bright "reflections"
		const brightRoll = Math.random();
		if (brightRoll < 0.7) {
			brightnesses[i] = 0.3 + Math.random() * 0.3;
		} else if (brightRoll < 0.95) {
			brightnesses[i] = 0.6 + Math.random() * 0.3;
		} else {
			brightnesses[i] = 0.9 + Math.random() * 0.1; // bright sparkles
		}

		// 3 layers for parallax-like depth
		layers[i] = Math.floor(Math.random() * 3) / 2; // 0, 0.5, 1
	}

	geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
	geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
	geometry.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
	geometry.setAttribute('aSpeed', new THREE.BufferAttribute(speeds, 1));
	geometry.setAttribute('aBrightness', new THREE.BufferAttribute(brightnesses, 1));
	geometry.setAttribute('aLayer', new THREE.BufferAttribute(layers, 1));

	const uniforms = {
		uTime: { value: 0 },
		uMouse: { value: new THREE.Vector2(10, 10) },
		uMouseStrength: { value: 0 },
		uMouseMode: { value: 0 },
		uResolution: { value: new THREE.Vector2(width, height) },
		uDpr: { value: dpr }
	};

	const material = new THREE.ShaderMaterial({
		vertexShader,
		fragmentShader,
		uniforms,
		transparent: true,
		blending: THREE.AdditiveBlending,
		depthWrite: false,
		depthTest: false
	});

	const points = new THREE.Points(geometry, material);

	return { points, uniforms, geometry, material };
}
