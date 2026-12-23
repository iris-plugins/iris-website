// Top-level links, shared by the header and the home page's mobile menu.
export const REPO = 'https://github.com/Alpenl/iris';

export function navLinks(en: boolean) {
	const base = import.meta.env.BASE_URL + (en ? 'en/' : '');
	return [
		{ label: en ? 'Docs' : '文档', href: `${base}guide/getting-started/`, match: /\/(guide|community)\// },
		{ label: en ? 'Plugins' : '插件开发', href: `${base}plugins/overview/`, match: /\/(plugins|reference)\// },
		{ label: en ? 'UI design' : '界面设计', href: `${base}design/`, match: /\/design\// },
		{ label: en ? 'Download' : '下载', href: `${base}#download`, match: undefined },
	];
}
