import { List } from "./list";
import { Numeric } from "./numeric";
import { Tuple } from "./tuple";

export class Text {
  private constructor(private readonly value: string) { }

  public static from(text: string) {
    return new Text(text);
  }

  public get lines(): List<Text> {
    return List.from(this.value.split("\n").map(item => new Text(item))).except(line => line.empty);
  }

  public get empty(): boolean {
    return this.value.trim().length === 0;
  }

  public splitAtIndex(index: number): Tuple<Text, Text> {
    const first = new Text(this.value.slice(0, index));
    const second = new Text(this.value.slice(index));

    return Tuple.from(first, second);
  }

  public toNumericOr(fallback: Numeric): Numeric {
    const number = Number(this.value);

    if (!Number.isFinite(number) || Number.isNaN(number)) {
      return fallback;
    }

    return Numeric.from(Number(this.value));
  }
  
  public when<A, B>(condition: (text: Text) => boolean, output: (text: Text) => A, fallback: (text: Text) => B): A | B {
    if (condition(this)) {
      return output(this);
    }

    return fallback(this);
  }

  public equals(text: Text): boolean {
    return text.value === this.value;
  }
}
