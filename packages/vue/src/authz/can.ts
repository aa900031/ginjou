import type { CanAccessParams, CanAccessResult } from '@ginjou/core'
import type { UseQueryReturnType } from '@tanstack/vue-query'
import type { Simplify } from 'type-fest'
import type { UseQueryClientContextProps } from '../query'
import type { ToMaybeRefs } from '../utils/refs'
import type { UseAuthzContextFromProps } from './authz'
import { CanAccess } from '@ginjou/core'
import { useQuery } from '@tanstack/vue-query'
import { useQueryCallbacks } from 'tanstack-query-callbacks/vue'
import { computed, unref } from 'vue-demi'
import { useQueryClientContext } from '../query'
import { useAuthzContext } from './authz'

export type UseCanAccessProps<
	TError,
> = ToMaybeRefs<
	CanAccess.Props<TError>
>

export type UseCanAccessContext = Simplify<
	& UseAuthzContextFromProps
	& UseQueryClientContextProps
>

export type UseCanAccessResult<
	TError,
> = Simplify<
	& UseQueryReturnType<CanAccessResult, TError>
>

export function useCanAccess<
	TError = unknown,
>(
	props: UseCanAccessProps<TError>,
	context?: UseCanAccessContext,
): UseCanAccessResult<TError> {
	const authz = useAuthzContext({ ...context, strict: true })
	const queryClient = useQueryClientContext(context)

	const params = computed<CanAccessParams>(() => {
		return {
			action: unref(props.action),
			resource: unref(props.resource),
			params: unref(props.params),
			meta: unref(props.meta),
		}
	})

	const queryKey = computed(() => CanAccess.createQueryKey({
		params: unref(params),
	}))
	const queryFn = CanAccess.createQueryFn({
		authz,
		getParams: () => unref(params),
	})
	const enabledFn = computed(() => {
		const queryOptions = unref(props.queryOptions)
		return CanAccess.createQueryEnabledFn({
			getAuthz: () => authz,
			getEnabled: () => queryOptions?.enabled,
		})
	})
	const query = useQuery<CanAccessResult, TError>(
		computed(() => ({
			...unref(props.queryOptions),
			queryKey,
			queryFn,
			enabled: () => unref(enabledFn) as any, // FIXME: vue-query resolves this getter to a query-core enabled callback at runtime.
			retry: false,
		})),
		queryClient,
	)
	useQueryCallbacks<CanAccessResult, TError>({
		queryKey,
		queryClient,
		onSuccess: (...args) => unref(props?.queryOptions)?.onSuccess?.(...args),
		onError: (...args) => unref(props?.queryOptions)?.onError?.(...args),
	})

	return query
}
