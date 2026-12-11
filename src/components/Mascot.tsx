import type { ReactNode } from 'react';
import type { MascotMood } from '../content/types';
import { characterById, type Character } from '../engine/rewards';
import { cx } from './ui';

/** Friendly robot mascot (original design). Colour/antenna change per unlockable character. */
export function Robot({
  mood = 'happy',
  character = 'beep',
  size = 120,
  className,
  float = true,
}: {
  mood?: MascotMood;
  character?: string | Character;
  size?: number;
  className?: string;
  float?: boolean;
}) {
  const ch = typeof character === 'string' ? characterById(character) : character;
  const armsUp = mood === 'celebrate';
  const wave = mood === 'wave';
  return (
    <svg
      viewBox="0 0 120 130"
      width={size}
      height={size * (130 / 120)}
      className={cx(float && 'animate-float', className)}
      role="img"
      aria-label={`${ch.name} the robot`}
    >
      {/* antenna */}
      <line x1="60" y1="22" x2="60" y2="8" stroke={ch.body} strokeWidth="4" strokeLinecap="round" />
      {ch.antenna === 'bulb' && <circle cx="60" cy="7" r="6" fill={ch.accent} />}
      {ch.antenna === 'bolt' && <path d="M62 0 L54 9 H60 L57 16 L66 6 H60 Z" fill={ch.accent} />}
      {ch.antenna === 'star' && <path d="M60 0 L62.5 5 L68 5.5 L64 9 L65 14.5 L60 12 L55 14.5 L56 9 L52 5.5 L57.5 5 Z" fill={ch.accent} />}
      {ch.antenna === 'heart' && <path d="M60 14 C50 7 54 0 60 5 C66 0 70 7 60 14 Z" fill={ch.accent} />}
      {ch.antenna === 'double' && (
        <>
          <line x1="48" y1="22" x2="42" y2="9" stroke={ch.body} strokeWidth="4" strokeLinecap="round" />
          <circle cx="42" cy="8" r="5" fill={ch.accent} />
          <circle cx="60" cy="7" r="5" fill={ch.accent} />
        </>
      )}
      {ch.antenna === 'crown' && <path d="M49 13 L52 3 L57 9 L60 1 L63 9 L68 3 L71 13 Z" fill={ch.accent} />}

      {/* arms */}
      <g stroke={ch.body} strokeWidth="7" strokeLinecap="round" fill="none">
        {armsUp ? (
          <>
            <path d="M22 84 L8 60" />
            <path d="M98 84 L112 60" />
          </>
        ) : (
          <>
            <path d="M22 86 L10 102" />
            {wave ? <path d="M98 84 L112 62" className="origin-[98px_84px] animate-wiggle" /> : <path d="M98 86 L110 102" />}
          </>
        )}
      </g>
      {/* body */}
      <rect x="28" y="74" width="64" height="44" rx="16" fill={ch.body} />
      <rect x="44" y="84" width="32" height="18" rx="8" fill="#ffffff" opacity="0.9" />
      <circle cx="52" cy="93" r="3.5" fill={ch.accent} />
      <circle cx="60" cy="93" r="3.5" fill="#34d399" />
      <circle cx="68" cy="93" r="3.5" fill="#f472b6" />
      {/* feet */}
      <rect x="36" y="116" width="16" height="10" rx="5" fill={ch.body} />
      <rect x="68" y="116" width="16" height="10" rx="5" fill={ch.body} />
      {/* head */}
      <rect x="14" y="20" width="92" height="60" rx="24" fill={ch.body} />
      <rect x="22" y="28" width="76" height="44" rx="18" fill="#f2f0ff" />
      <Face mood={mood} />
      {/* ears */}
      <rect x="6" y="40" width="10" height="20" rx="5" fill={ch.accent} />
      <rect x="104" y="40" width="10" height="20" rx="5" fill={ch.accent} />
    </svg>
  );
}

function Face({ mood }: { mood: MascotMood }) {
  const ink = '#2d2a4a';
  switch (mood) {
    case 'thinking':
      return (
        <g>
          <ellipse cx="46" cy="48" rx="5" ry="6" fill={ink} />
          <ellipse cx="74" cy="48" rx="5" ry="6" fill={ink} />
          <circle cx="48" cy="46" r="1.8" fill="#fff" />
          <circle cx="76" cy="46" r="1.8" fill="#fff" />
          <path d="M66 37 L80 34" stroke={ink} strokeWidth="3" strokeLinecap="round" />
          <path d="M52 62 Q60 60 68 62" stroke={ink} strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      );
    case 'surprised':
      return (
        <g>
          <circle cx="46" cy="47" r="6.5" fill={ink} />
          <circle cx="74" cy="47" r="6.5" fill={ink} />
          <circle cx="48" cy="45" r="2" fill="#fff" />
          <circle cx="76" cy="45" r="2" fill="#fff" />
          <ellipse cx="60" cy="62" rx="5" ry="6" fill={ink} />
        </g>
      );
    case 'celebrate':
      return (
        <g>
          <path d="M40 50 Q46 42 52 50" stroke={ink} strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M68 50 Q74 42 80 50" stroke={ink} strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M46 58 Q60 72 74 58 Z" fill={ink} />
          <path d="M52 62 Q60 68 68 62" fill="#ff8fab" />
          <circle cx="36" cy="60" r="4" fill="#ffb3c7" opacity="0.8" />
          <circle cx="84" cy="60" r="4" fill="#ffb3c7" opacity="0.8" />
        </g>
      );
    default:
      return (
        <g>
          <ellipse cx="46" cy="48" rx="5" ry="6.5" fill={ink} />
          <ellipse cx="74" cy="48" rx="5" ry="6.5" fill={ink} />
          <circle cx="48" cy="45.5" r="2" fill="#fff" />
          <circle cx="76" cy="45.5" r="2" fill="#fff" />
          <path d="M48 60 Q60 70 72 60" stroke={ink} strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <circle cx="36" cy="60" r="4" fill="#ffb3c7" opacity="0.7" />
          <circle cx="84" cy="60" r="4" fill="#ffb3c7" opacity="0.7" />
        </g>
      );
  }
}

/** Robot with a speech bubble. */
export function MascotSays({
  children,
  mood = 'happy',
  character,
  size = 96,
  className,
}: {
  children: ReactNode;
  mood?: MascotMood;
  character?: string;
  size?: number;
  className?: string;
}) {
  return (
    <div className={cx('flex items-end gap-3', className)}>
      <div className="shrink-0">
        <Robot mood={mood} character={character} size={size} />
      </div>
      <div className="relative mb-6 rounded-3xl rounded-bl-md bg-white px-5 py-4 text-lg leading-relaxed shadow-md ring-1 ring-brand-100 animate-pop">
        {children}
      </div>
    </div>
  );
}
