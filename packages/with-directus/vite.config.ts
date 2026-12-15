import { DEFAULT_CONFIG } from '@ginjou/pack-config'
import { defineConfig } from 'vite-plus'
import { mergeConfig } from 'vite-plus/pack'

export default defineConfig({
	pack: mergeConfig(DEFAULT_CONFIG, {
		platform: 'browser',
		entry: [
			'src/index.ts',
		],
		deps: {
			neverBundle: [
				'@ginjou/core',
				'@directus/sdk',
			],
		},
	}),
})
