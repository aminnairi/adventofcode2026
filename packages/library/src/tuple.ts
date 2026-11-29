export class Tuple<A,B> {
  private constructor(public readonly first: A, public readonly second: B) { }

  public static from<A, B>(first: A, second: B) {
    return new Tuple(first, second);
  }

  public updateSecond<C>(update: (secod: B) => C): Tuple<A, C> {
    return new Tuple(this.first, update(this.second));
  }
}
