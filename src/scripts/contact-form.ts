export function initContactForm(): void {
	const form = document.getElementById('contact-form');
	const status = document.getElementById('contact-status');
	const button = document.getElementById('send-button');

	if (!(form instanceof HTMLFormElement) || !status || !(button instanceof HTMLButtonElement)) {
		return;
	}

	const formEl = form;
	const statusEl = status;
	const buttonEl = button;
	const endpoint = (formEl.dataset.endpoint ?? '').trim();

	function setStatus(message: string, state: 'idle' | 'success' | 'error' = 'idle') {
		statusEl.textContent = message;
		statusEl.dataset.state = state;
	}

	formEl.addEventListener('submit', async (event) => {
		event.preventDefault();
		if (!formEl.checkValidity()) {
			formEl.reportValidity();
			return;
		}

		const data = new FormData(form);
		const payload = {
			name: String(data.get('name') ?? '').trim(),
			email: String(data.get('email') ?? '').trim(),
			message: String(data.get('message') ?? '').trim(),
		};

		if (!endpoint) {
			setStatus(
				'El formulario todavía no está conectado. Escribinos por Discord y te respondemos.',
				'error',
			);
			return;
		}

		buttonEl.disabled = true;
		buttonEl.textContent = 'Enviando...';
		setStatus('Enviando tu mensaje...');

		try {
			const response = await fetch(endpoint, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(payload),
			});

			if (!response.ok) {
				throw new Error(`HTTP ${response.status}`);
			}

			formEl.reset();
			setStatus('¡Mensaje enviado! Te respondemos a la brevedad.', 'success');
			buttonEl.textContent = 'Enviado ✔';
			window.setTimeout(() => {
				buttonEl.textContent = 'Enviar';
			}, 3000);
		} catch {
			setStatus('No pudimos enviar el mensaje. Probá de nuevo o escribinos por Discord.', 'error');
			buttonEl.textContent = 'Enviar';
		} finally {
			buttonEl.disabled = false;
		}
	});
}
