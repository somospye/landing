interface DiscordWidget {
	presence_count?: number;
	members?: Array<{ username?: string }>;
	channels?: Array<{ name?: string }>;
}

const WIDGET_URL = 'https://discord.com/api/guilds/768278151435386900/widget.json';
const WIDGET_TIMEOUT_MS = 8000;
const TYPING_DELAY_MS = 5;

export function initHero(): void {
	const consoleElement = document.getElementById('console');
	const consoleContainer = document.getElementById('console-container');
	const inviteUrl = consoleContainer?.dataset.inviteUrl ?? 'https://discord.gg/programacion';
	const onlineCountElement = document.getElementById('online-count');
	const onlineLabel = document.getElementById('online-label');

	if (!consoleElement) return;

	const consoleEl: HTMLElement = consoleElement;

	const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	const consoleIsVisible =
		consoleContainer !== null && consoleContainer.getClientRects().length > 0;

	function scrollToBottom() {
		const scroller = consoleEl?.parentElement;
		if (!scroller) return;
		scroller.scrollTo({
			top: scroller.scrollHeight,
			behavior: prefersReducedMotion ? 'auto' : 'smooth',
		});
	}

	function wait(ms: number) {
		return new Promise((resolve) => setTimeout(resolve, ms));
	}

	function newLine() {
		consoleEl.appendChild(document.createElement('br'));
	}

	async function write(line: string, delay = TYPING_DELAY_MS) {
		if (!consoleEl) return;

		const lineElement = document.createElement('span');
		consoleEl.appendChild(lineElement);
		scrollToBottom();

		for (const character of line) {
			if (character === '\n') {
				newLine();
				scrollToBottom();
				continue;
			}
			lineElement.textContent += character;
			if (delay > 0) await wait(delay);
			scrollToBottom();
		}
	}

	function appendLink(href: string, label: string) {
		const link = document.createElement('a');
		link.href = href;
		link.textContent = label;
		link.target = '_blank';
		link.rel = 'noopener noreferrer';
		link.className = 'text-[#19e64c] underline';
		consoleEl.appendChild(link);
		scrollToBottom();
	}

	async function spinner(duration: number) {
		const spinnerElement = document.createElement('span');
		const spinnerChars = ['|', '/', '—', '\\'];
		let index = 0;
		const interval = setInterval(() => {
			spinnerElement.textContent = spinnerChars[index % spinnerChars.length];
			index++;
		}, 100);
		spinnerElement.textContent = spinnerChars[0];
		consoleEl.appendChild(spinnerElement);
		scrollToBottom();
		await wait(duration);
		clearInterval(interval);
		spinnerElement.remove();
	}

	function startInfiniteSpinner(): () => void {
		const spinnerElement = document.createElement('span');
		consoleEl.appendChild(spinnerElement);

		const spinnerChars = ['|', '/', '—', '\\'];
		let index = 0;
		const interval = setInterval(() => {
			spinnerElement.textContent = spinnerChars[index % spinnerChars.length];
			index++;
		}, 100);

		return () => {
			clearInterval(interval);
			spinnerElement.remove();
		};
	}

	function input(): Promise<string> {
		const inputElement = document.createElement('input');
		inputElement.setAttribute('aria-label', 'Respuesta');
		inputElement.autocomplete = 'off';
		inputElement.style.background = 'transparent';
		inputElement.style.border = 'none';
		inputElement.style.color = 'white';
		inputElement.style.outline = 'none';
		inputElement.style.font = 'inherit';
		consoleEl.appendChild(inputElement);
		inputElement.focus();

		return new Promise<string>((resolve) => {
			inputElement.addEventListener('keydown', (event) => {
				if (event.key !== 'Enter') return;

				const value = inputElement.value;
				inputElement.disabled = true;
				const valueElement = document.createElement('span');
				valueElement.textContent = `${value}\n`;
				consoleEl.replaceChild(valueElement, inputElement);
				scrollToBottom();
				resolve(value);
			});
		});
	}

	function showOnlineCount(to: number) {
		if (onlineLabel) onlineLabel.hidden = false;
		startCount(to);
	}

	function startCount(to: number) {
		if (!onlineCountElement) return;
		const countEl: HTMLElement = onlineCountElement;

		if (prefersReducedMotion) {
			countEl.textContent = String(to);
			return;
		}

		const duration = 1200;
		const startTime = performance.now();
		const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t);

		const step = (now: number) => {
			const progress = Math.min((now - startTime) / duration, 1);
			const current = Math.round(to * easeInOut(progress));
			countEl.textContent = String(current);
			if (progress < 1) requestAnimationFrame(step);
		};

		requestAnimationFrame(step);
	}

	function isValidWidget(data: DiscordWidget | null): data is DiscordWidget {
		return data !== null && typeof data === 'object';
	}

	async function loadWidget(): Promise<DiscordWidget | null> {
		const controller = new AbortController();
		const timeout = setTimeout(() => controller.abort(), WIDGET_TIMEOUT_MS);

		try {
			const response = await fetch(WIDGET_URL, {
				signal: controller.signal,
				headers: { Accept: 'application/json' },
			});
			if (!response.ok) return null;
			return (await response.json()) as DiscordWidget;
		} catch {
			return null;
		} finally {
			clearTimeout(timeout);
		}
	}

	async function runConsole(data: DiscordWidget) {
		const channels = Array.isArray(data.channels) ? data.channels : [];
		const members = Array.isArray(data.members) ? data.members : [];
		const presenceCount = typeof data.presence_count === 'number' ? data.presence_count : 0;

		await write('Cargando datos de la comunidad...');
		await spinner(1200);
		consoleEl.replaceChildren();

		await write('Cargando canales de voz...');
		await spinner(900);
		newLine();
		await write(`Canales cargados: ${channels.length}\n`);

		for (const channel of channels) {
			await write(`  - #${channel.name}\n`, 0);
			await wait(10);
		}
		newLine();

		await write('Cargando miembros...');
		await spinner(1200);
		newLine();
		await write(`Miembros cargados: ${members.length}\n`);
		for (const member of members) {
			await write(`  - ${member.username}\n`, 0);
			await wait(10);
		}
		newLine();

		await write('Finalizando...');
		await spinner(900);
		newLine();
		newLine();
		await write(`Bienvenido a PyE! Actualmente hay ${presenceCount} personas en línea.\n`);

		for (;;) {
			await write('¿Quieres unirte a nosotros?: Si(S) No(N) ');
			const response = await input();
			const normalized = response.trim().toLowerCase();

			if (normalized === 's' || normalized === 'si' || normalized === 'sí') {
				newLine();
				await write('Procesando tu solicitud de unión...');
				await spinner(1200);
				newLine();
				await write('¡Listo! Abrí el enlace para unirte:\n');
				appendLink(inviteUrl, '→ Unirme a Somos PyE');
				break;
			}

			if (normalized === 'n' || normalized === 'no') {
				newLine();
				await write('No hay problema :c\n');
				await write('¡Que tengas un buen día!\n');
				await write('Recuerda que siempre eres bienvenido a unirte más tarde.\n');
				break;
			}

			newLine();
			await write('No pude entender tu respuesta.\n');
			await write('Por favor, intenta nuevamente.\n');
		}
	}

	async function start() {
		if (consoleIsVisible && !prefersReducedMotion) {
			const stopSpinner = startInfiniteSpinner();
			const [data] = await Promise.all([loadWidget(), wait(2500)]);
			stopSpinner();

			if (!isValidWidget(data)) {
				if (consoleEl) {
					await write('No pudimos cargar los datos de la comunidad.\n', 15);
					await write('Podés unirte igual desde el botón de Discord.\n', 15);
				}
				return;
			}

			showOnlineCount(data.presence_count ?? 0);
			await runConsole(data);
			return;
		}

		// En móvil (o con movimiento reducido) sólo actualizamos el contador.
		const data = await loadWidget();
		showOnlineCount(data?.presence_count ?? 0);
	}

	// Enfoca la terminal al hacer clic, sin romper la selección de texto.
	consoleContainer?.addEventListener('click', () => {
		const inputs = consoleEl.getElementsByTagName('input');
		inputs[inputs.length - 1]?.focus();
	});

	start();
}
