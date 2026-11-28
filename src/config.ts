import type {
	ExpressiveCodeConfig,
	LicenseConfig,
	NavBarConfig,
	ProfileConfig,
	SiteConfig,
} from "./types/config";
import { LinkPreset } from "./types/config";

export const siteConfig: SiteConfig = {
	title: "Yaron's Life",
	subtitle: "Yaron's Blog",
	lang: "zh_CN", // Language code, e.g. 'en', 'zh_CN', 'ja', etc.
	themeColor: {
		hue: 355, // 纯爱樱花粉 (Sakura Pink)
		fixed: true, // 隐藏主题色调节器
	},
	banner: {
		enable: false,
		src: "assets/images/demo-banner.png", // Relative to the /src directory. Relative to the /public directory if it starts with '/'
		position: "center", // Equivalent to object-position, only supports 'top', 'center', 'bottom'. 'center' by default
		credit: {
			enable: false, // Display the credit text of the banner image
			text: "", // Credit text to be displayed
			url: "", // (Optional) URL link to the original artwork or artist's page
		},
	},
	toc: {
		enable: true, // Display the table of contents on the right side of the post
		depth: 2, // Maximum heading depth to show in the table, from 1 to 3
	},
	favicon: [
		// Leave this array empty to use the default favicon
		{
			src: '/favicon/favicon.png', // Path of the favicon, relative to the /public directory
			theme: 'light',              // (Optional) Either 'light' or 'dark', set only if you have different favicons for light and dark mode
			sizes: '32x32',              // (Optional) Size of the favicon, set only if you have favicons of different sizes
		}
	],
};

export const navBarConfig: NavBarConfig = {
	links: [
		LinkPreset.Home,
		LinkPreset.Archive,
		{ name: "文章地图", url: "/series/", icon: "fa6-solid:map" },
		{ name: "追番小窝", url: "/bangumi/", icon: "fa6-solid:tv" }, // ✨ 在这里为你新增了追番页面的入口
		{
			name: "探索",
			url: "/stats/",
			icon: "fa6-solid:compass",
			children: [
				{
					name: "生日小屋",
					url: "/birthday/",
					icon: "fa6-solid:cake-candles",
					onlyOnBirthday: true,
				},
				{
					name: "网站统计",
					url: "/stats/",
					icon: "fa6-solid:chart-pie",
				},
				{
					name: "旅行足迹",
					url: "/travel/",
					icon: "fa6-solid:location-dot",
				},
				{
					name: "开发手账",
					url: "/dev/",
					icon: "fa6-solid:code",
				},
				{
					name: "小小收藏馆",
					url: "/collection/",
					icon: "fa6-solid:heart",
				},
				{
					name: "动画会社",
					url: "/studios/",
					icon: "fa6-solid:clapperboard",
				},
			],
		},
		LinkPreset.About,
		//{
		//name: "GitHub",
		//url: "https://github.com/saicaca/fuwari", // Internal links should not include the base path, as it is automatically added
		//external: true, // Show an external link icon and will open in a new tab
		//},
	],
};

export const profileConfig: ProfileConfig = {
	avatar: "assets/images/avatar-yui.png", // Relative to the /src directory. Relative to the /public directory if it starts with '/'
	name: "Yaron",
	bio: "日落尤其温暖，人间皆是热爱",
	links: [
		//{
		//name: "Twitter",
		//icon: "fa6-brands:twitter", // Visit https://icones.js.org/ for icon codes
		// You will need to install the corresponding icon set if it's not already included
		// `pnpm add @iconify-json/<icon-set-name>`
		//url: "https://twitter.com",
		//},
		//{
		//name: "Steam",
		//icon: "fa6-brands:steam",
		//url: "https://store.steampowered.com",
		//},
		{
			name: "GitHub",
			icon: "fa6-brands:github",
			url: "https://github.com/Yaronluo",
		},
		{
			name: "X",
			icon: "fa6-brands:x-twitter",
			url: "https://x.com/Yaronluo",
		},
		{
			name: "Instagram",
			icon: "fa6-brands:instagram",
			url: "https://www.instagram.com/Yaronluo/",
		},
		{
			name: 'QQ',
			icon: 'fa6-brands:qq',
			url: 'https://qm.qq.com/q/2jKJhKcCjm',
		},
		{
			name: 'Bilibili',
			icon: 'fa6-brands:bilibili',
			url: 'https://space.bilibili.com/321153856',
		},
	],
};

export const licenseConfig: LicenseConfig = {
	enable: true,
	name: "CC BY-NC-SA 4.0",
	url: "https://creativecommons.org/licenses/by-nc-sa/4.0/",
};

export const expressiveCodeConfig: ExpressiveCodeConfig = {
	// Note: Some styles (such as background color) are being overridden, see the astro.config.mjs file.
	// Please select a dark theme, as this blog theme currently only supports dark background color
	theme: "github-dark",
};
