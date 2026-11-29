import { readFile } from "node:fs/promises";

export const readLines = async (path: string): Promise<Array<string>> => {
  const buffer = await readFile(path);
  const text = buffer.toString();
  const lines = text.split("\n").filter(line => line.trim().length !== 0);

  return lines;
};
