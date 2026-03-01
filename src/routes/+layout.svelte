<script lang="ts">
	import '../app.css';
	import Navigation from '$lib/components/layout/Navigation.svelte';
	import Footer from '$lib/components/layout/Footer.svelte';
	import { getScrollState } from '$lib/stores/scroll.svelte';

	let { children } = $props();

	const scroll = getScrollState();
</script>

<svelte:window bind:scrollY={scroll.scrollY} bind:innerWidth={scroll.innerWidth} bind:innerHeight={scroll.innerHeight} />

<svelte:head>
	<title>XVI Lustrum — N.S.R.V. Phocas</title>
	<meta name="description" content="Het 16e lustrum van Nijmeegse Studenten Roeivereniging Phocas. Een week vol roeien, feesten en tradities." />
	<meta property="og:title" content="XVI Lustrum — N.S.R.V. Phocas" />
	<meta property="og:description" content="Het 16e lustrum van Phocas. Een week die je niet wilt missen." />
	<meta property="og:type" content="website" />
</svelte:head>

<Navigation />

<main>
	{@render children()}
</main>

<Footer />
