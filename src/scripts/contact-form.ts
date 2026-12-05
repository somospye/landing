const FALLBACK_EMAIL = 'contacto@somospye.org';

/** Construye el enlace `mailto:` con asunto y cuerpo precargados. */
export function buildMailtoUrl(
	email: string,
	fields: { name: string; from: string; message: string },
): string {
	const subject = `Contacto desde somospye.org — ${fields.name}`;
	const body = [`Nombre: ${fields.name}`, `Email: ${fields.from}`, '', fields.message].join('\r\n');

	return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function initContactForm(): void {
	const form = document.getElementById('contact-form');
	const status = document.getElementById('contact-status');
	const button = document.getElementById('send-button');
	const fallback = document.getElementById('contact-mailto');

	if (!(form instanceof HTMLFormElement) || !status || !(button instanceof HTMLButtonElement)) {
		return;
	}

	const formEl = form;
	const statusEl: HTMLElement = status;
	const buttonEl: HTMLButtonElement = button;
	const fallbackEl = fallback instanceof HTMLAnchorElement ? fallback : null;
	const email = (formEl.dataset.contactEmail ?? FALLBACK_EMAIL).trim();

	function setStatus(message: string, state: 'idle' | 'success' | 'error' = 'idle') {
		statusEl.textContent = message;
		statusEl.dataset.state = state;
	}

	formEl.addEventListener('submit', (event) => {
		event.preventDefault();

		if (!formEl.checkValidity()) {
			formEl.reportValidity();
			return;
		}

		const data = new FormData(formEl);
		const mailto = buildMailtoUrl(email, {
			name: String(data.get('name') ?? '').trim(),
			from: String(data.get('email') ?? '').trim(),
			message: String(data.get('message') ?? '').trim(),
		});

		if (fallbackEl) {
			fallbackEl.href = mailto;
			fallbackEl.hidden = false;
		}

		setStatus('Te abrimos el cliente de correo con el mensaje listo para enviar.', 'success');
		buttonEl.textContent = 'Abriendo correo…';

		try {
			window.location.href = mailto;
		} catch {
			setStatus('No pudimos abrir el cliente de correo. Usá el enlace de abajo.', 'error');
		}

		window.setTimeout(() => {
			buttonEl.textContent = 'Enviar por email';
		}, 3000);
	});
}
