export function initReveal(): void {
	const elements = document.querySelectorAll<HTMLElement>('.reveal');
	const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	if (prefersReducedMotion || !('IntersectionObserver' in window)) {
		for (const element of elements) element.classList.add('visible');
		return;
	}

	const observer = new IntersectionObserver((entries) => {
		for (const entry of entries) {
			if (entry.isIntersecting) {
				entry.target.classList.add('visible');
				observer.unobserve(entry.target);
			}
		}
	});

	for (const element of elements) observer.observe(element);
}
