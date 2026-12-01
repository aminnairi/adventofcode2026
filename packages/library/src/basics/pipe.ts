export type Callback<A, B> = (input: A) => B

export function pipe<A, B>(value: A, first: Callback<A, B>): B
export function pipe<A, B, C>(value: A, first: Callback<A, B>, second: Callback<B, C>): C
export function pipe<A, B, C, D>(value: A, first: Callback<A, B>, second: Callback<B, C>, third: Callback<C, D>): D
export function pipe<A, B, C, D, E>(value: A, first: Callback<A, B>, second: Callback<B, C>, third: Callback<C, D>, fourth: Callback<D, E>): E
export function pipe<A, B, C, D, E, F>(value: A, first: Callback<A, B>, second: Callback<B, C>, third: Callback<C, D>, fourth: Callback<D, E>, fifth: Callback<E, F>): F
export function pipe<A, B, C, D, E, F, G>(value: A, first: Callback<A, B>, second: Callback<B, C>, third: Callback<C, D>, fourth: Callback<D, E>, fifth: Callback<E, F>, sixth: Callback<F, G>): G
export function pipe<A, B, C, D, E, F, G, H>(value: A, first: Callback<A, B>, second: Callback<B, C>, third: Callback<C, D>, fourth: Callback<D, E>, fifth: Callback<E, F>, sixth: Callback<F, G>, seventh: Callback<G, H>): H
export function pipe(value: unknown, ...callbacks: ReadonlyArray<Callback<unknown, unknown>>) {
  return callbacks.reduce((next, callback) => callback(next), value);
}
