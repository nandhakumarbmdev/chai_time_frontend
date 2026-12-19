import { DrinkArt } from '../components/DrinkArt.jsx';

// Cached per name so each drink keeps a stable component identity across renders.
const cache = new Map();

export function iconForDrink(name = '') {
  if (!cache.has(name)) {
    cache.set(name, function DrinkIcon(props) {
      return <DrinkArt name={name} {...props} />;
    });
  }
  return cache.get(name);
}
