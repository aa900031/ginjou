import { it, vi } from 'vitest'
import { createAggregateFn } from './aggregate'

const fn = vi.fn(async (r: number): Promise<number> => r)
const aggregateFn = createAggregateFn(
	fn,
	(allArgs, allResolves) => [
		[
			[
				allArgs.reduce((sum, [num]) => (sum += num), 0),
			] as any,
			allResolves,
		],
	],
)

// A bench's own `beforeEach` runs before each of its iterations; a test-level one runs once per `it`.
const benchOptions = {
	beforeEach: () => {
		fn.mockClear()
	},
}

// One test holding both benches keeps the CodSpeed URIs of the v4 `describe` + `bench`
// layout (`<file>::createAggregateFn::<bench>`), so their history carries over.
it('createAggregateFn', async ({ bench }) => {
	await bench('aggregation 1~3', benchOptions, async () => {
		await Promise.all(
			Array.from({ length: 3 }).map((item, index) => aggregateFn(index + 1)),
		)
	}).run()
	await bench('aggregation 1~10', benchOptions, async () => {
		await Promise.all(
			Array.from({ length: 10 }).map((item, index) => aggregateFn(index + 1)),
		)
	}).run()
})
