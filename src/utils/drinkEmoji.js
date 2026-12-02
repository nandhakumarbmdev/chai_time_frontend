// Single source of truth for drink emojis, derived from the drink name so stale DB emojis don't matter.
// Ordered: first matching keyword wins, so "Badam Milk" resolves before generic milk.
const EMOJI_RULES = [
  [/badam|almond/, '🌰'],
  [/horlicks/, '🥛'],
  [/boost/, '🍫'],
  [/tea|chai/, '🫖'],
  [/coffee|espresso|latte/, '☕'],
];

export function emojiForDrink(name = '', fallback = '☕') {
  const n = name.toLowerCase();
  return EMOJI_RULES.find(([re]) => re.test(n))?.[1] ?? fallback;
}
