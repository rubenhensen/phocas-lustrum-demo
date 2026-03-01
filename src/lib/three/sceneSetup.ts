import * as THREE from 'three';
import { createParticleSystem } from './WaterParticleSystem';

export function createScene(canvas: HTMLCanvasElement) {
	const isMobile = window.innerWidth < 768;
	const particleCount = isMobile ? 10000 : 25000;
	const pixelRatio = Math.min(window.devicePixelRatio, 2);

	const renderer = new THREE.WebGLRenderer({
		canvas,
		alpha: true,
		antialias: false,
		powerPreference: 'high-performance'
	});
	renderer.setPixelRatio(pixelRatio);
	renderer.setSize(window.innerWidth, window.innerHeight);

	const scene = new THREE.Scene();

	const w = window.innerWidth;
	const h = window.innerHeight;
	const aspect = w / h;
	const frustumSize = h;
	const camera = new THREE.OrthographicCamera(
		(-frustumSize * aspect) / 2,
		(frustumSize * aspect) / 2,
		frustumSize / 2,
		-frustumSize / 2,
		0.1,
		1000
	);
	camera.position.z = 500;

	const { points, uniforms } = createParticleSystem({
		count: particleCount,
		width: w * 1.4,
		height: h * 1.4,
		dpr: pixelRatio
	});
	scene.add(points);

	// =============================================
	// MOUSE MODE: 0 = tight follow, 1 = disjointed
	// =============================================
	let mouseMode = 0; // start with tight follow
	let targetMouseMode = 0;
	uniforms.uMouseMode = { value: 0 };

	// Raw mouse position from events
	const rawMouse = new THREE.Vector2(10, 10);
	// What we actually send to the shader
	const mouse = new THREE.Vector2(10, 10);
	const targetMouse = new THREE.Vector2(10, 10);

	let mouseStrength = 0;
	let targetMouseStrength = 0;
	let mouseActive = false;
	let mouseTimeout: ReturnType<typeof setTimeout> | null = null;

	// Disjointed mode state: wandering influence point
	const wanderOffset = new THREE.Vector2(0, 0);
	const wanderTarget = new THREE.Vector2(0, 0);
	let wanderTimer = 0;

	function onMouseMove(e: MouseEvent) {
		rawMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
		rawMouse.y = -((e.clientY / window.innerHeight) * 2 - 1);
		targetMouseStrength = 1;
		mouseActive = true;

		if (mouseTimeout) clearTimeout(mouseTimeout);
		mouseTimeout = setTimeout(() => {
			targetMouseStrength = 0.3;
		}, 150);
	}

	function onMouseLeave() {
		targetMouseStrength = 0;
		mouseActive = false;
	}

	function onTouchMove(e: TouchEvent) {
		if (e.touches.length > 0) {
			const touch = e.touches[0];
			rawMouse.x = (touch.clientX / window.innerWidth) * 2 - 1;
			rawMouse.y = -((touch.clientY / window.innerHeight) * 2 - 1);
			targetMouseStrength = 1;
			mouseActive = true;
		}
	}

	function onTouchEnd() {
		targetMouseStrength = 0;
		mouseActive = false;
	}

	// Toggle mode with M key
	function onKeyDown(e: KeyboardEvent) {
		if (e.key === 'm' || e.key === 'M') {
			targetMouseMode = targetMouseMode === 0 ? 1 : 0;
			console.log(`Mouse mode: ${targetMouseMode === 0 ? 'Tight follow' : 'Disjointed ambient'}`);
		}
	}

	canvas.addEventListener('mousemove', onMouseMove);
	canvas.addEventListener('mouseleave', onMouseLeave);
	canvas.addEventListener('touchmove', onTouchMove, { passive: true });
	canvas.addEventListener('touchend', onTouchEnd);
	window.addEventListener('keydown', onKeyDown);

	// Auto ripple for mobile
	let autoRippleTimer: ReturnType<typeof setInterval> | null = null;
	if (isMobile) {
		autoRippleTimer = setInterval(() => {
			if (mouseActive) return;
			rawMouse.set(
				(Math.random() - 0.5) * 1.4,
				(Math.random() - 0.5) * 1.4
			);
			targetMouseStrength = 0.7;
			setTimeout(() => {
				if (!mouseActive) targetMouseStrength = 0;
			}, 1200);
		}, 2500);
	}

	// Animation
	let animationId: number;
	let isVisible = true;

	function onVisibilityChange() {
		isVisible = !document.hidden;
		if (isVisible) clock.getDelta();
	}
	document.addEventListener('visibilitychange', onVisibilityChange);

	const clock = new THREE.Clock();

	function animate() {
		animationId = requestAnimationFrame(animate);
		if (!isVisible) return;

		const elapsed = clock.getElapsedTime();
		const dt = clock.getDelta();
		uniforms.uTime.value = elapsed;

		// Smooth mode blend
		mouseMode += (targetMouseMode - mouseMode) * 0.04;
		uniforms.uMouseMode.value = mouseMode;

		// ---- Compute target influence position per mode ----

		if (mouseMode < 0.5) {
			// MODE A — tight: target IS the raw mouse, lerp fast
			targetMouse.copy(rawMouse);
		} else {
			// MODE B — disjointed: wander around the mouse position
			// The influence point drifts with noise-driven offsets
			wanderTimer += dt;

			// Pick a new wander target every ~1.5s
			if (wanderTimer > 1.5) {
				wanderTimer = 0;
				wanderTarget.set(
					(Math.random() - 0.5) * 0.6,
					(Math.random() - 0.5) * 0.6
				);
			}

			// Slowly drift the offset toward the wander target
			wanderOffset.lerp(wanderTarget, 0.015);

			// Influence point = mouse + large, slowly-moving offset
			targetMouse.set(
				rawMouse.x + wanderOffset.x,
				rawMouse.y + wanderOffset.y
			);
		}

		// Lerp speed: tight = fast (0.15), disjointed = very slow (0.02)
		const lerpSpeed = THREE.MathUtils.lerp(0.15, 0.02, mouseMode);
		mouse.lerp(targetMouse, lerpSpeed);
		uniforms.uMouse.value.copy(mouse);

		// Smooth mouse strength
		mouseStrength += (targetMouseStrength - mouseStrength) * 0.08;
		uniforms.uMouseStrength.value = mouseStrength;

		renderer.render(scene, camera);
	}

	function onResize() {
		const w = window.innerWidth;
		const h = window.innerHeight;
		const aspect = w / h;
		const frustumSize = h;

		camera.left = (-frustumSize * aspect) / 2;
		camera.right = (frustumSize * aspect) / 2;
		camera.top = frustumSize / 2;
		camera.bottom = -frustumSize / 2;
		camera.updateProjectionMatrix();

		renderer.setSize(w, h);
		uniforms.uResolution.value.set(w, h);
	}

	window.addEventListener('resize', onResize);
	animate();

	return {
		destroy() {
			cancelAnimationFrame(animationId);
			canvas.removeEventListener('mousemove', onMouseMove);
			canvas.removeEventListener('mouseleave', onMouseLeave);
			canvas.removeEventListener('touchmove', onTouchMove);
			canvas.removeEventListener('touchend', onTouchEnd);
			window.removeEventListener('keydown', onKeyDown);
			window.removeEventListener('resize', onResize);
			document.removeEventListener('visibilitychange', onVisibilityChange);
			if (autoRippleTimer) clearInterval(autoRippleTimer);
			if (mouseTimeout) clearTimeout(mouseTimeout);
			renderer.dispose();
			scene.clear();
		}
	};
}
