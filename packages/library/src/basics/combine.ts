export type Callback<A, B> = (input: A) => B

export function combine<A, B>(first: Callback<A, B>): (value: A) => B
export function combine<A, B, C>(first: Callback<A, B>, second: Callback<B, C>): (value: A) => C
export function combine<A, B, C, D>(first: Callback<A, B>, second: Callback<B, C>, third: Callback<C, D>): (value: A) => D
export function combine<A, B, C, D, E>(first: Callback<A, B>, second: Callback<B, C>, third: Callback<C, D>, fourth: Callback<D, E>): (value: A) => E
export function combine<A, B, C, D, E, F>(first: Callback<A, B>, second: Callback<B, C>, third: Callback<C, D>, fourth: Callback<D, E>, fifth: Callback<E, F>): (value: A) => F
export function combine<A, B, C, D, E, F, G>(first: Callback<A, B>, second: Callback<B, C>, third: Callback<C, D>, fourth: Callback<D, E>, fifth: Callback<E, F>, sixth: Callback<F, G>): (value: A) => G
export function combine(...callbacks: ReadonlyArray<Callback<unknown, unknown>>) {
  return (value: unknown) => {
    return callbacks.reduce((next, callback) => callback(next), value);
  };
}
