import { defineConfig } from 'vite-plus/pack'
import { customExports } from './custom-exports.mjs'

export const DEFAULT_CONFIG = defineConfig({
	format: ['esm', 'cjs'],
	clean: true,
	exports: {
		devExports: true,
		customExports,
	},
	dts: {
		compilerOptions: {
			composite: false,
			preserveSymlinks: false,
		},
		tsconfig: './tsconfig.app.json',
	},
})
