export function initMobileMenu(): void {
	const button = document.getElementById('menu-button');
	const menu = document.getElementById('mobile-menu');
	const closeButton = document.getElementById('menu-close');

	if (!button || !menu || !closeButton) return;

	const buttonEl = button;
	const menuEl = menu;
	const closeEl = closeButton;

	const isOpen = () => menuEl.getAttribute('aria-hidden') === 'false';

	function setOpen(open: boolean) {
		menuEl.classList.toggle('translate-x-full', !open);
		menuEl.setAttribute('aria-hidden', String(!open));
		if (open) {
			menuEl.removeAttribute('inert');
		} else {
			menuEl.setAttribute('inert', '');
		}
		buttonEl.setAttribute('aria-expanded', String(open));
		buttonEl.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
		document.body.classList.toggle('menu-open', open);

		if (open) {
			menuEl.querySelector<HTMLElement>('a[href]')?.focus();
		} else {
			buttonEl.focus();
		}
	}

	buttonEl.addEventListener('click', () => setOpen(!isOpen()));
	closeEl.addEventListener('click', () => setOpen(false));

	for (const link of menuEl.querySelectorAll<HTMLAnchorElement>('a[href]')) {
		link.addEventListener('click', () => setOpen(false));
	}

	document.addEventListener('keydown', (event) => {
		if (event.key === 'Escape' && isOpen()) {
			event.preventDefault();
			setOpen(false);
		}
	});

	// Mantiene el foco dentro del panel mientras está abierto.
	menuEl.addEventListener('keydown', (event) => {
		if (event.key !== 'Tab' || !isOpen()) return;

		const focusables = menuEl.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
		const first = focusables[0];
		const last = focusables[focusables.length - 1];
		if (!first || !last) return;

		if (event.shiftKey && document.activeElement === first) {
			event.preventDefault();
			last.focus();
		} else if (!event.shiftKey && document.activeElement === last) {
			event.preventDefault();
			first.focus();
		}
	});
}
