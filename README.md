# adventofcode2026

[![License](https://img.shields.io/github/license/aminnairi/adventofcode2026)](https://github.com/aminnairi/adventofcode2026/blob/main/LICENSE) ![Advent of Code](https://img.shields.io/badge/Advent%20of%20Code-2026-brightgreen)
![TypeScript](https://img.shields.io/badge/Language-TypeScript-blue?logo=typescript) [![Continuous Integration](https://github.com/aminnairi/adventofcode2026/actions/workflows/continuous-integration.yaml/badge.svg)](https://github.com/aminnairi/adventofcode2026/actions/workflows/continuous-integration.yaml) 

Advent of code 2026 edition written in TypeScript for Node.js.

⭐⭐⭐⭐☆☆☆☆☆☆☆☆☆☆☆☆☆☆☆☆☆☆☆☆☆☆☆☆☆☆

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
