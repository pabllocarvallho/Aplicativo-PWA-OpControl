// PWA service worker registration with safety guards.
// Registers only in production browsers, never in iframes/previews,
// and supports `?sw=off` to unregister.
import { registerSW } from 'virtual:pwa-register';

const HOST_DENY_PREFIXES = ['id-preview--', 'preview--'];
const HOST_DENY_SUFFIXES = [
	'.lovableproject.com',
	'.lovableproject-dev.com',
	'.beta.lovable.dev',
	'.app-preview.com',
	'.app-preview.io',
];
const HOST_DENY_EXACT = [
	'lovableproject.com',
	'lovableproject-dev.com',
	'beta.lovable.dev',
];

async function unregisterAppSW() {
	if (!('serviceWorker' in navigator)) return;
	try {
		const regs = await navigator.serviceWorker.getRegistrations();
		await Promise.all(
			regs
				.filter((r) => {
					const url = r.active?.scriptURL || r.installing?.scriptURL || r.waiting?.scriptURL || '';
					return url.endsWith('/sw.js');
				})
				.map((r) => r.unregister()),
		);
	} catch {
		/* ignore */
	}
}

function shouldRefuse() {
	if (!import.meta.env.PROD) return true;
	if (typeof window === 'undefined') return true;
	try {
		if (window.self !== window.top) return true;
	} catch {
		return true;
	}
	const host = window.location.hostname;
	if (HOST_DENY_PREFIXES.some((p) => host.startsWith(p))) return true;
	if (HOST_DENY_EXACT.includes(host)) return true;
	if (HOST_DENY_SUFFIXES.some((s) => host.endsWith(s))) return true;
	if (new URLSearchParams(window.location.search).get('sw') === 'off') return true;
	return false;
}

export function setupPWA() {
	if (shouldRefuse()) {
		unregisterAppSW();
		return;
	}
	registerSW({ immediate: true });
}
