export const alphabet = [0, 1, 2];
export const taskIds = ["first", "second", "sum", "difference", "equal", "maximum"];

export function expectedByte(id, input) {
  if (!Array.isArray(input) || input.length !== 2 ||
      input.some(b => !Number.isInteger(b) || b < 0 || b > 255)) {
    throw new Error("Expected exactly two bytes.");
  }
  const [a, b] = input;
  switch (id) {
    case "first": return a;
    case "second": return b;
    case "sum": return (a + b) & 255;
    case "difference": return (a - b) & 255;
    case "equal": return Number(a === b);
    case "maximum": return Math.max(a, b);
    default: throw new Error("Unknown task.");
  }
}

export function casesFor(id) {
  return alphabet.flatMap(a => alphabet.map(b => ({
    input: [a, b], output: [expectedByte(id, [a, b])]
  })));
}

if (process.argv[1] && import.meta.url === new URL(process.argv[1], "file:").href) {
  console.log(JSON.stringify(Object.fromEntries(taskIds.map(id => [id, casesFor(id)])), null, 2));
}
