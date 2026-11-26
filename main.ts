// Entry for make.fun's "The Best Advice I Ever Got" bounty: a single
// sentence, no longer than 200 characters, about the best advice ever
// received. Dad's advice is the kind that sounds like a joke until the
// day you need it: never argue with a fool, because strangers cannot
// tell which one of you is the fool, and the fool has had far more
// practice. It is funny, it is plain, and it is advice a father would
// actually give his kid before sending them into the world. Running the
// program prints the sentence, and nothing else.

/** The best advice, in one sentence. */
function jokeLine(): string {
  return "My dad always said: 'Never argue with a fool — strangers can't tell which one you are, and the fool has had more practice.'";
}

const line = jokeLine();
// The brief caps the entry at one sentence of at most 200 characters:
// fail loudly instead of silently printing an entry that breaks the rules.
if (line.length > 200 || line.includes("\n")) {
  throw new Error("Advice line breaks the one-sentence, 200-character brief.");
}

console.log(line);
