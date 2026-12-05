/** Ejecuta `callback` cuando el DOM está listo (los scripts de Astro son módulos diferidos). */
export function onReady(callback: () => void): void {
	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', callback, { once: true });
		return;
	}
	callback();
}
