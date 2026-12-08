import type { RouterGoParams, RouterLocation } from '@ginjou/core'
import type { RouteLocationNormalizedLoaded, RouteLocationRaw } from 'vue-router'
import type { RouteGoMeta, RouteParsedMeta } from './router'

export function toRouteLocation(
	params: RouterGoParams<RouteGoMeta>,
	current: RouteLocationNormalizedLoaded,
): RouteLocationRaw {
	const {
		meta = {},
		to,
		type,
		query,
		hash,
		keepQuery,
		keepHash,
	} = params

	const {
		query: currentQuery,
		hash: currentHash,
	} = current

	const nextQuery = {
		...(keepQuery && currentQuery),
		...query,
	}

	// vue-router appends `hash` to the URL as is, so it needs its leading `#`.
	const nextHash = resolveHash(hash) || (keepHash && resolveHash(currentHash)) || ''

	return JSON.parse(JSON.stringify({
		...meta,
		...('name' in meta)
			? {
					path: undefined,
					name: meta.name,
					params: meta.params,
				}
			: {
					path: to,
					name: undefined,
				},
		replace: !!(meta.replace ?? type === 'replace'),
		query: nextQuery,
		hash: nextHash ? `#${nextHash}` : undefined,
	}))
}

export function toLocation(
	current: RouteLocationNormalizedLoaded,
): RouterLocation<RouteParsedMeta> {
	return {
		path: current.path,
		params: current.params,
		query: current.query,
		hash: resolveHash(current.hash) || undefined,
		meta: {
			location: current,
		},
	}
}

function resolveHash(
	rawHash: string | undefined,
): string | undefined {
	return rawHash?.replace(/^#/, '')
}
