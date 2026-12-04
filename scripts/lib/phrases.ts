// Two- and three-word phrases from a job description that the CV does not
// contain. Hints for a human to check, not part of the coverage score: an
// ATS does not score them, and many will be ad copy rather than requirements.

const STOPWORDS = new Set(
  `a about above across after all also an and any are as at be been being both but by can could do does done each
  either etc every few for from get gets had has have help helps how i if in including into is it its it's join
  just keep least less like make makes many may me more most much must my new no nor not of off on once one only
  or other our out over own per plus same see should so some such than that the their them then there these they
  this those through to too under until up us very via was we well were what when where which while who whom
  why will with within without would you you'll you're you've your yours we're we've they're leading partnering ability able always amazing awesome based
  best big build building candidate candidates chance company day days deep driven every excellent
  experience experienced exciting fast good great hands hands-on high ideal ideally looking love minimum
  opportunity part people plan player position preferred professional proven quickly real reading role
  similar skills solid strong team teams time top use used using want way work working world year years`
    .split(/\s+/)
    .filter(Boolean),
);

function splitIntoChunks(text: string): string[][] {
  return text
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .split(/[,.;:!?()[\]{}"\n•|]+|\s[-–—]\s/)
    .map((chunk) =>
      chunk
        .split(/\s+/)
        .map((word) => word.replace(/^[^\p{L}\p{N}#+]+|[^\p{L}\p{N}#+]+$/gu, ""))
        .filter(Boolean),
    );
}

function isContentWord(word: string): boolean {
  return !STOPWORDS.has(word) && /\p{L}/u.test(word) && !/\d/.test(word);
}

// "front-end" and "frontend", "e-commerce" and "ecommerce" read as one word.
function joinHyphens(text: string): string {
  return text.replace(/(\p{L})-(\p{L})/gu, "$1$2");
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
}

function singular(word: string): string {
  return word.length > 3 && word.endsWith("s") && !word.endsWith("ss")
    ? word.slice(0, -1)
    : word;
}

// Matches the phrase with each word in singular or plural, any whitespace or
// hyphen between words, and no letters glued to either end.
function phrasePattern(words: string[]): RegExp {
  const body = words
    .map((word) => `${escapeRegExp(singular(word))}(?:e?s)?`)
    .join("[\\s-]+");
  return new RegExp(`(?<![\\p{L}\\p{N}])${body}(?![\\p{L}\\p{N}])`, "iu");
}

export function findPhraseHints(
  jobText: string,
  cvText: string,
  limit = 15,
): string[] {
  const counts = new Map<string, { words: string[]; count: number; first: number }>();
  let position = 0;
  for (const chunk of splitIntoChunks(jobText)) {
    for (let size = 2; size <= 3; size += 1) {
      for (let start = 0; start + size <= chunk.length; start += 1) {
        const words = chunk.slice(start, start + size);
        position += 1;
        if (!words.every(isContentWord)) continue;
        const key = words.map((word) => singular(joinHyphens(word))).join(" ");
        const entry = counts.get(key);
        if (entry) entry.count += 1;
        else counts.set(key, { words, count: 1, first: position });
      }
    }
  }

  const cv = joinHyphens(cvText);
  return [...counts.values()]
    .filter((entry) => !phrasePattern(entry.words.map(joinHyphens)).test(cv))
    .sort((a, b) => b.count - a.count || a.first - b.first)
    .map((entry) => entry.words.join(" "))
    .slice(0, limit);
}
