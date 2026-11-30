# adventofcode2026

Advent of code 2026 edition written in TypeScript for Node.js.

## Usage

In a new terminal, run the library test watcher.

```bash
npm -w packages/library start
```

In a new terminal, run the watcher for the wanted day.

```bash
npm -w days/day1/part1 start
```

> [!TIP]
> Replace `day1` with the available [days](./days) and `part1` with the available part.

## Test

### All

```bash
npm --workspaces --if-present test
```

### Per day

```bash
npm -w days/day1/part1 test
```

### Library

```bash
npm -w packages/library test
```
