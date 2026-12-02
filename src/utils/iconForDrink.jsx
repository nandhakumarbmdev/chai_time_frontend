import { Bean, Milk } from 'lucide-react';
import { emojiForDrink } from './drinkEmoji.js';

// Renders an emoji with the same sizing props as a lucide icon, so callers can swap freely.
// Cached per emoji so each drink keeps a stable component identity across renders.
const cache = new Map();
const emojiIcon = (emoji) => {
  if (cache.has(emoji)) return cache.get(emoji);
  function EmojiIcon({ size = 24, className = '' }) {
    return (
      <span
        aria-hidden="true"
        className={`inline-flex select-none items-center justify-center leading-none ${className}`}
        style={{ fontSize: size * 0.9, width: size, height: size }}
      >
        {emoji}
      </span>
    );
  }
  cache.set(emoji, EmojiIcon);
  return EmojiIcon;
};

// Ordered: first matching keyword wins. Black coffee and plain milk keep line icons;
// every other drink renders its emoji from drinkEmoji.js.
const RULES = [
  [/black/, Bean],
  [/milk/, Milk],
];

export function iconForDrink(name = '') {
  const n = name.toLowerCase();
  if (/badam|almond|horlicks|boost/.test(n)) return emojiIcon(emojiForDrink(n));
  return RULES.find(([re]) => re.test(n))?.[1] ?? emojiIcon(emojiForDrink(n));
}
