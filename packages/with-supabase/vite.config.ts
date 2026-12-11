import { DEFAULT_CONFIG } from '@ginjou/pack-config'
import { defineConfig } from 'vite-plus'
import { mergeConfig } from 'vite-plus/pack'

export default defineConfig({
	pack: mergeConfig(DEFAULT_CONFIG, {
		platform: 'neutral',
		entry: [
			'src/index.ts',
		],
		deps: {
			neverBundle: [
				'@ginjou/core',
				'@supabase/supabase-js',
				'@supabase/postgrest-js',
			],
		},
	}),
})
