// The UI design record: one folder per Iris release in src/design/<version>/, with
// boards.json (order, group, title, size) and one HTML drawing per board and language.
// Released folders are never edited; a new release gets a new folder.
import { compareVersions } from './versions';

export type Lang = 'zh' | 'en';
type Text = Record<Lang, string>;
export interface Board {
	id: string;
	group: string;
	title: Text;
	size: Record<Lang, [number, number]>;
}

const indexes = import.meta.glob<Board[]>('./design/*/boards.json', { eager: true, import: 'default' });
const drawings = import.meta.glob<string>('./design/*/*/*.html', { eager: true, query: '?raw', import: 'default' });

/** Releases with a design record, newest first. */
export const versions = Object.keys(indexes)
	.map((path) => path.split('/')[2])
	.sort((a, b) => compareVersions(b, a));

export function design(version: string): Board[] {
	const index = indexes[`./design/${version}/boards.json`];
	if (!index) throw new Error(`No UI design for Iris v${version} in src/design/`);
	return index;
}

export function drawing(version: string, lang: Lang, id: string): string {
	const html = drawings[`./design/${version}/${lang}/${id}.html`];
	if (!html) throw new Error(`Missing drawing src/design/${version}/${lang}/${id}.html`);
	return html;
}

export const designUrl = (lang: Lang, version: string, board?: string) =>
	`${import.meta.env.BASE_URL}${lang === 'en' ? 'en/' : ''}design/v${version}/${board ? `#${board}` : ''}`;

/** What changed since the previous recorded release, or null for the first one. */
export function changes(version: string) {
	const previous = versions[versions.indexOf(version) + 1];
	if (!previous) return null;
	const [now, before] = [design(version), design(previous)];
	const old = new Set(before.map((b) => b.id));
	const kept = new Set(now.map((b) => b.id));
	// Drawings show the app's own version number, which alone is not a design change.
	const body = (v: string, id: string) =>
		(['zh', 'en'] as const).map((lang) => drawing(v, lang, id).replaceAll(`v${v}`, 'v')).join();
	return {
		previous,
		added: now.filter((b) => !old.has(b.id)),
		changed: now.filter((b) => old.has(b.id) && body(version, b.id) !== body(previous, b.id)),
		removed: before.filter((b) => !kept.has(b.id)),
	};
}
