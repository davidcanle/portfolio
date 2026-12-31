/** @type {import('tailwindcss').Config} */
import daisyui from 'daisyui'
import defaultTheme from 'tailwindcss/defaultTheme.js'
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	darkMode: 'class',
	theme: {
		extend: {
			colors: {
				surface: '#222222',
			},
			fontFamily: {
				sans: ['"Onest Variable"', ...defaultTheme.fontFamily.sans],
			},
		},
	},
	plugins: [daisyui],
	daisyui: {
		// El fondo y el color de texto los pone el layout, según el modo claro/oscuro
		base: false,
		themes: ['light'],
		logs: false,
	},
}
