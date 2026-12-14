import type { Suit } from '../types/game';
import { SUIT_META } from '../data/puzzles';

interface SuitGlyphProps {
  suit: Suit;
  size?: number;
  inverted?: boolean;
  showLabel?: boolean;
  className?: string;
}

export function SuitGlyph({
  suit,
  size = 13,
  inverted = false,
  showLabel = false,
  className = '',
}: SuitGlyphProps) {
  const meta = SUIT_META[suit];
  const fill = inverted ? 'currentColor' : meta.inkHex;

  return (
    <span className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        {suit === 'diamond' && <path d="M8 1.5L14.5 8L8 14.5L1.5 8L8 1.5Z" fill={fill} />}
        {suit === 'circle' && <circle cx="8" cy="8" r="6" fill={fill} />}
        {suit === 'triangle' && <path d="M8 2L14.5 13.5H1.5L8 2Z" fill={fill} />}
        {suit === 'square' && <rect x="2.25" y="2.25" width="11.5" height="11.5" rx="1.5" fill={fill} />}
      </svg>
      {showLabel && (
        <span
          className="text-[11px] font-semibold tracking-wide"
          style={inverted ? undefined : { color: meta.inkHex }}
        >
          {meta.name}
        </span>
      )}
    </span>
  );
}

export function ChainworkLogo({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="2"
        y="4"
        width="22"
        height="16"
        rx="8"
        stroke="#D99B26"
        strokeWidth="2.4"
      />
      <rect
        x="24"
        y="4"
        width="22"
        height="16"
        rx="8"
        stroke="#F4EFE4"
        strokeWidth="2.4"
      />
      <path
        d="M17 12H31"
        stroke="#D99B26"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
