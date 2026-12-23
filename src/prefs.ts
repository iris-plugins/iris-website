// Theme and language choices, shared by the header menus (PrefMenu.astro) and the
// segmented controls in the mobile menus (PrefSegments.astro).
import system from './icons/system.svg?raw';
import sun from './icons/sun.svg?raw';
import moon from './icons/moon.svg?raw';

export type Pref = 'theme' | 'lang';

export function prefOptions(pref: Pref, en: boolean) {
	return pref === 'theme'
		? {
				label: en ? 'Theme' : '主题',
				options: [
					{ value: 'auto', label: en ? 'System' : '跟随系统', icon: system },
					{ value: 'light', label: en ? 'Light' : '浅色', icon: sun },
					{ value: 'dark', label: en ? 'Dark' : '深色', icon: moon },
				],
			}
		: {
				label: en ? 'Language' : '语言',
				options: [
					{ value: 'auto', label: en ? 'Browser' : '跟随浏览器', icon: undefined },
					{ value: 'zh', label: '简体中文', icon: undefined },
					{ value: 'en', label: 'English', icon: undefined },
				],
			};
}
