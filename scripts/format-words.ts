export function wordCompare(a: string, b: string): number {
  const af = a.toLocaleLowerCase();
  const bf = b.toLocaleLowerCase();
  if (af < bf) return -1;
  if (af > bf) return 1;
  if (a < b) return -1;
  if (a > b) return 1;
  return 0;
}

export async function formatWords(filePath: string): Promise<boolean> {
  const file = Bun.file(filePath);
  if (!(await file.exists())) {
    throw new Error(`File not found: ${filePath}`);
  }
  const content = await file.text();
  const lines = content.split(/\r?\n/);
  const words = lines.filter((l) => l.length > 0 && !l.startsWith("#"));

  const formattedLines = ["# cspell-tools: keep-case no-split", "", ...words.sort(wordCompare)];

  const formatted = formattedLines.join("\n") + "\n";
  if (formatted !== content) {
    await file.write(formatted);
    return false;
  }
  return true;
}

if (import.meta.main) {
  const files = Bun.argv.slice(2);
  if (files.length === 0) {
    console.error("Usage: bun run scripts/format-words.ts <file1> <file2> ...");
    process.exit(1);
  }

  for (const filePath of files) {
    const ok = await formatWords(filePath);
    if (!ok) {
      console.log(`Fixing ${filePath}`);
    }
  }
}
