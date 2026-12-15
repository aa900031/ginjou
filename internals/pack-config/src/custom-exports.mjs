import * as path from 'node:path'

// Copied from `@aa900031/tsdown-config`, whose entry imports `tsdown` at the top level.
export function customExports(exports, ctx) {
	const formats = [['import', 'es'], ['require', 'cjs']]
	const pkgRoot = path.dirname(ctx.pkg.packageJsonPath)
	for (const [output, config] of Object.entries(exports)) {
		if (config == null || typeof config !== 'object')
			continue
		const typeChunkName = path.join(output, 'index.d')
		for (const [name, format] of formats) {
			const configValue = config[name]
			const chunks = ctx.chunks[format]
			if (typeof configValue !== 'string' || chunks == null)
				continue
			const typeChunk = findTypeChunk(chunks, typeChunkName)
			if (typeChunk) {
				exports[output][name] = {
					types: `./${path.relative(pkgRoot, path.join(typeChunk.outDir, typeChunk.fileName))}`,
					default: configValue,
				}
			}
		}
	}
	return exports
}

function findTypeChunk(chunks, targetName) {
	const exactMatch = chunks.find(chunk => isEntryChunk(chunk) && chunk.name === targetName)
	if (exactMatch)
		return exactMatch
	const baseName = targetName.split('/')[0]
	if (baseName !== 'index') {
		const flatMatch = chunks.find(chunk => isEntryChunk(chunk) && chunk.name === `${baseName}.d`)
		if (flatMatch)
			return flatMatch
	}
	return chunks.find(chunk => isEntryChunk(chunk) && chunk.name.endsWith('.d')) || null
}

function isEntryChunk(chunk) {
	return chunk.type === 'chunk' && chunk.isEntry
}
