export class List<A> {
  private constructor(private readonly items: A[]) { }

  public static from<A>(items: A[]) {
    return new List(items);
  }

  public update<B>(updater: (item: A) => B): List<B> {
    return new List(this.items.map(item => updater(item)));
  }

  public forEach(effect: (item: A) => void) {
    this.items.forEach(item => {
      effect(item);
    });
  }

  public except(condition: (item: A) => boolean): List<A> {
    return new List(this.items.filter(item => {
      return !condition(item);
    }));
  }

  public transform<B>(initialValue: B, transformer: (accumulator: B, item: A) => B): B {
    return this.items.reduce((accumulator, item) => {
      return transformer(accumulator, item);
    }, initialValue);
  }
}
