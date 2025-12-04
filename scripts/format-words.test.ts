import { expect, test } from "bun:test";

const INPUT_WORD = `# cspell-tools: keep-case no-split

bcd
abc
ABC
Abc
bcD
BCD
`;

const EXPECTED_WORD = `# cspell-tools: keep-case no-split

ABC
Abc
abc
BCD
bcD
bcd
`;

import { formatWords } from "./format-words.js";

test("formatWords formats word list correctly", async () => {
  await Bun.file("words.txt").write(INPUT_WORD);

  const result = await formatWords("words.txt");
  expect(result).toBe(false);

  const formattedContent = await Bun.file("words.txt").text();
  expect(formattedContent).toBe(EXPECTED_WORD);
});

test("formatWords returns true for already formatted file", async () => {
  await Bun.file("words.txt").write(EXPECTED_WORD);

  const result = await formatWords("words.txt");
  expect(result).toBe(true);

  const formattedContent = await Bun.file("words.txt").text();
  expect(formattedContent).toBe(EXPECTED_WORD);
});

test("formatWords handles non-existent file", async () => {
  expect(formatWords("nonexistent.txt")).rejects.toThrow("File not found: nonexistent.txt");
});
