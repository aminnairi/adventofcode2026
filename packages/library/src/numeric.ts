export class Numeric {
  private constructor(private readonly value: number) {}

  public static from(value: number) {
    return new Numeric(value);
  }

  public increment(): Numeric {
    return new Numeric(this.value + 1);
  }

  public add(numeric: Numeric): Numeric {
    return new Numeric(this.value + numeric.value);
  }

  public subtract(numeric: Numeric): Numeric {
    return new Numeric(this.value - numeric.value);
  }

  public get negative(): boolean {
    return this.value < 0;
  }

  public greaterThan(numeric: Numeric): boolean {
    return this.value > numeric.value;
  }

  public equals(numeric: Numeric): boolean {
    return this.value === numeric.value;
  }

  public lessThan(numeric: Numeric): boolean {
    return this.value < numeric.value;
  }

  public modulo(numeric: Numeric): Numeric {
    return new Numeric(this.value % numeric.value);
  }

  public remainderBy(numeric: Numeric): Numeric {
    return new Numeric(Math.floor(this.value / numeric.value));
  }

  public get absolute(): Numeric {
    return new Numeric(Math.abs(this.value));
  }

  public when<A, B>(condition: (value: Numeric) => boolean, output: (value: Numeric) => A, fallback: (value: Numeric) => B): A | B {
    if (condition(this)) {
      return output(this);
    }

    return fallback(this);
  }

  public unwrap(): number {
    return this.value;
  }
}
