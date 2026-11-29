type UnaryFunction<A, B> = (input: A) => B

export function compose<A, B, C, D>(first: UnaryFunction<A, B>, second: UnaryFunction<B, C>, third: UnaryFunction<C, D>): UnaryFunction<A, D>
export function compose<A, B, C>(first: UnaryFunction<A, B>, second: UnaryFunction<B, C>): UnaryFunction<A, C>
export function compose(...callbacks: ReadonlyArray<UnaryFunction<unknown, unknown>>): UnaryFunction<unknown, unknown> {
  return function(value: unknown) {
    return callbacks.reduce((previousValue, callback) => callback(previousValue), value);
  } 
}
