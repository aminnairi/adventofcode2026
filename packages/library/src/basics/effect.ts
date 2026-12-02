export function effect<A>(callback: (value: A) => void) {
  return (value: A): A => {
    callback(value);
    return value;
  };
}
