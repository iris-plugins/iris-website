// Browser side of the theme and language controls. Any element with
// `data-pref="theme|lang"` and `data-value` sets that preference when clicked.
// Theme uses Starlight's own storage key, so its early inline script keeps working;
// language is stored under `iris-lang` and read by src/lang-redirect.js.
import { pick, targetFor } from './lang-redirect.js';

const KEYS = { theme: 'starlight-theme', lang: 'iris-lang' } as const;
type Pref = keyof typeof KEYS;

const light = matchMedia('(prefers-color-scheme: light)');
const read = (pref: Pref) => localStorage.getItem(KEYS[pref]) || 'auto';

function sync() {
	const theme = read('theme');
	document.documentElement.dataset.theme = theme === 'auto' ? (light.matches ? 'light' : 'dark') : theme;
	document.querySelectorAll<HTMLElement>('[data-pref]').forEach((el) => {
		const on = String(el.dataset.value === read(el.dataset.pref as Pref));
		el.setAttribute(el.getAttribute('role') === 'menuitemradio' ? 'aria-checked' : 'aria-pressed', on);
	});
}

document.addEventListener('click', (e) => {
	const el = (e.target as Element).closest<HTMLElement>('[data-pref]');
	if (!el) return;
	const pref = el.dataset.pref as Pref;
	const value = el.dataset.value!;
	if (value === 'auto') localStorage.removeItem(KEYS[pref]);
	else localStorage.setItem(KEYS[pref], value);
	sync();
	if (pref === 'lang') {
		const to = targetFor(pick(value), location);
		if (to) location.assign(to);
	}
});

light.addEventListener('change', sync);
window.addEventListener('pageshow', sync);
sync();
