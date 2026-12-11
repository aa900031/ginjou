import { DEFAULT_CONFIG } from '@ginjou/pack-config'
import { defineConfig } from 'vite-plus'
import { mergeConfig } from 'vite-plus/pack'

export default defineConfig({
	pack: mergeConfig(DEFAULT_CONFIG, {
		platform: 'browser',
		entry: [
			'src/index.ts',
		],
		unbundle: true,
		deps: {
			neverBundle: [
				'@ginjou/core',
				'@ginjou/svelte',
				'svelte',
				'svelte-spa-router',
			],
		},
	}),
})
