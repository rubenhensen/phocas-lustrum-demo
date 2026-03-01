let scrollY = $state(0);
let innerWidth = $state(0);
let innerHeight = $state(0);

export function getScrollState() {
	return {
		get scrollY() { return scrollY; },
		set scrollY(v: number) { scrollY = v; },
		get innerWidth() { return innerWidth; },
		set innerWidth(v: number) { innerWidth = v; },
		get innerHeight() { return innerHeight; },
		set innerHeight(v: number) { innerHeight = v; },
		get isMobile() { return innerWidth < 768; },
		get isTablet() { return innerWidth >= 768 && innerWidth < 1024; },
		get isDesktop() { return innerWidth >= 1024; },
		get scrollProgress() {
			if (typeof document === 'undefined') return 0;
			const docHeight = document.documentElement.scrollHeight - innerHeight;
			return docHeight > 0 ? scrollY / docHeight : 0;
		}
	};
}
