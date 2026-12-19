import { useId } from 'react';

// How each drink looks, matched by name. First match wins; anything else is a plain glass of COLOR.
const LOOKS = [
  [/badam|almond/, { color: '#f0b93f', extra: 'almonds' }],
  [/horlicks/, { color: '#e3c48f', extra: 'spoon' }],
  [/boost|chocolate/, { color: '#6b3126', extra: 'energy' }],
  [/ginger/, { color: '#d39246', extra: 'ginger' }],
  [/black/, { color: '#3b2118' }],
  [/coffee|espresso|latte/, { color: '#8a5536', vessel: 'tumbler' }],
  [/tea|chai/, { color: '#b9713d' }],
  [/milk/, { color: '#f1e4c8' }],
  [/lemon|lime/, { color: '#d9c23c' }],
];
const OTHER = { color: '#c9607a' };

const GLASS = 'M11 15 H37 L33.5 43 Q33 46 30 46 H18 Q15 46 14.5 43 Z';
// One wavelength is 16 units, the distance the wave slides before repeating
const WAVE = `M-16 0 ${'q4 -2.6 8 0 t8 0 '.repeat(5)}V40 H-16 Z`;
const STEAM = ['M19 11 C15 8 23 6 19 2', 'M29 11 C25 8 33 6 29 2'];

function Steam() {
  return STEAM.map((d, i) => <path key={d} d={d} className="drink-steam" style={{ animationDelay: `${i * 1.3}s` }} />);
}

/** See-through ribbed glass with a rippling drink */
function Glass({ color, extra }) {
  const clip = useId();
  return (
    <>
      <clipPath id={clip}>
        <path d={GLASS} />
      </clipPath>
      <path d={GLASS} fill="var(--surface-2)" fillOpacity="0.5" />
      <g clipPath={`url(#${clip})`}>
        <g className="drink-pour" style={{ transform: 'translateY(22px)' }}>
          {/* Chocolate malt has a froth: a pale wave peeping out above the drink */}
          {extra === 'energy' && <path d={WAVE} fill="#d8ab84" className="drink-wave" />}
          <g transform={extra === 'energy' ? 'translate(0 4)' : undefined}>
            <path d={WAVE} fill={color} className="drink-wave" />
          </g>
        </g>
        {extra === 'almonds' &&
          [[19, 22, 0], [28, 24, 1.1]].map(([x, y, delay]) => (
            <g key={x} className="drink-bob" style={{ animationDelay: `-${delay}s` }}>
              <ellipse cx={x} cy={y} rx="3.6" ry="2.3" fill="#a9632f" stroke="#fff" strokeWidth="0.8" />
            </g>
          ))}
      </g>
      {[19, 24, 29].map((x) => (
        <line key={x} x1={x} y1="33" x2={24 + (x - 24) * 0.9} y2="42" stroke="#fff" strokeOpacity="0.45" strokeWidth="1.6" strokeLinecap="round" />
      ))}
      <path d={GLASS} fill="none" stroke="var(--muted)" strokeOpacity="0.55" strokeWidth="1.8" strokeLinejoin="round" />
      {extra === 'energy' && (
        <path d="M27 25 L18 36 H23.5 L21 44 L31 32 H25.5 Z" fill="#ffd23f" stroke="#fff" strokeWidth="0.8" strokeLinejoin="round" className="drink-bolt" />
      )}
      {extra === 'spoon' && (
        <g className="drink-stir">
          <path d="M33 4 L24 30" stroke="#8d98a5" strokeWidth="2.6" strokeLinecap="round" />
          <ellipse cx="23" cy="33" rx="3" ry="4.5" transform="rotate(19 23 33)" fill="#aab4c0" />
        </g>
      )}
      {extra === 'ginger' && (
        <g className="drink-bob">
          <circle cx="36" cy="16" r="6" fill="#efd08a" stroke="#b98d45" strokeWidth="1.6" />
          <path d="M33 16 h6 M36 13 v6" stroke="#b98d45" strokeWidth="1" strokeLinecap="round" />
        </g>
      )}
    </>
  );
}

/** South Indian filter coffee: steel tumbler standing in its davara */
function Tumbler({ color }) {
  return (
    <>
      <path d="M12 14 H36 L33.5 18 L31.5 38 H16.5 L14.5 18 Z" fill="#cfd6de" stroke="#8d98a5" strokeWidth="1.4" strokeLinejoin="round" />
      <ellipse cx="24" cy="15" rx="10.5" ry="2.8" fill={color} />
      {[[20, 15, 0], [25, 14.5, 0.7], [29, 15.5, 1.4]].map(([x, y, delay]) => (
        <circle key={x} cx={x} cy={y} r="1.4" fill="#e6c49c" className="drink-bubble" style={{ animationDelay: `-${delay}s` }} />
      ))}
      <path d="M19 21 L20.5 34" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M5 35 H43 L38 45 Q37 46 35 46 H13 Q11 46 10 45 Z" fill="#b9c2cc" stroke="#8d98a5" strokeWidth="1.4" strokeLinejoin="round" />
    </>
  );
}

const VESSELS = { tumbler: Tumbler };

/** Small animated picture of a drink, used wherever an emoji used to be */
export function DrinkArt({ name = '', size = 24, className = '' }) {
  const look = LOOKS.find(([re]) => re.test(name.toLowerCase()))?.[1] ?? OTHER;
  const Vessel = VESSELS[look.vessel] ?? Glass;

  return (
    <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden="true" className={`shrink-0 overflow-visible ${className}`}>
      <Vessel color={look.color} extra={look.extra} />
      {look.extra !== 'spoon' && <Steam />}
    </svg>
  );
}
