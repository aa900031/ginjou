import { builder } from '@nuxt/module-builder/tsdown'
import { defineConfig } from 'vite-plus'

export default defineConfig({
	pack: {
		plugins: [
			builder(),
		],
	},
})
