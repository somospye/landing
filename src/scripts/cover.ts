export function initCover(): void {
	const cover = document.getElementById('cover');
	if (!cover) return;

	const hideCover = () => {
		cover.style.display = 'none';
	};

	if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
		hideCover();
		return;
	}

	const logo = document.querySelector<SVGSVGElement>('#logo');
	const text = document.getElementById('text');
	const targetLogo = document.querySelector<SVGSVGElement>('svg[data-target="logo"]');

	if (!logo || !text || !targetLogo) {
		hideCover();
		return;
	}

	const logoElement = logo;

	const position = (element: Element) => {
		const rect = element.getBoundingClientRect();
		return {
			top: rect.top + window.scrollY,
			left: rect.left + window.scrollX,
			width: rect.width,
			height: rect.height,
		};
	};

	const animate = () => {
		const logoPosition = position(logoElement);
		const targetPosition = position(targetLogo);

		text.style.display = 'none';

		logoElement.remove();
		document.body.appendChild(logoElement);
		Object.assign(logoElement.style, {
			position: 'absolute',
			top: `${logoPosition.top}px`,
			left: `${logoPosition.left}px`,
			width: `${logoPosition.width}px`,
			height: `${logoPosition.height}px`,
			animation: 'none',
			transition: 'none',
			opacity: '1',
			zIndex: '103',
		});

		hideCover();

		logoElement.style.transition =
			'top 0.7s ease-in-out, left 0.7s ease-in-out, width 0.7s ease-in-out, height 0.7s ease-in-out';
		logoElement.style.transitionTimingFunction = 'cubic-bezier(.88,-0.55,.43,.99)';
		logoElement.style.top = `${targetPosition.top}px`;
		logoElement.style.left = `${targetPosition.left}px`;
		logoElement.style.width = `${targetPosition.width}px`;
		logoElement.style.height = `${targetPosition.height}px`;

		const center = {
			x: targetPosition.left + targetPosition.width / 2,
			y: targetPosition.top + targetPosition.height / 2,
		};
		const radius = Math.hypot(window.innerWidth, window.innerHeight);

		const fullCover = document.createElement('div');
		Object.assign(fullCover.style, {
			position: 'absolute',
			top: `${center.y - radius}px`,
			left: `${center.x - radius}px`,
			width: `${radius * 2}px`,
			height: `${radius * 2}px`,
			zIndex: '102',
			backgroundColor: getComputedStyle(document.documentElement).getPropertyValue('--bg-3'),
			borderRadius: '50%',
			transform: 'scale(1)',
			transition: 'transform 0.5s ease-in-out',
			transitionTimingFunction: 'cubic-bezier(.63,-0.82,.69,.73)',
		});
		document.body.appendChild(fullCover);

		window.setTimeout(() => {
			fullCover.style.transform = 'scale(0)';

			window.setTimeout(() => {
				logoElement.remove();
				fullCover.remove();
			}, 1000);
		}, 250);
	};

	window.setTimeout(() => {
		try {
			animate();
		} catch {
			hideCover();
		}
	}, 1200);
}
