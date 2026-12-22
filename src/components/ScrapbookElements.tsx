import React from 'react';
import { FaIcon } from './FaIcon';
import type { FaIconName } from '../data/faIcons';

export type TapeVariant = 'yellow' | 'mint' | 'pink' | 'cream' | 'blue';

interface TapeStripProps {
  variant?: TapeVariant;
  className?: string;
  width?: number;
  rotate?: number;
}

export const TapeStrip: React.FC<TapeStripProps> = ({
  variant = 'yellow',
  className = '',
  width = 76,
  rotate = -8,
}) => {
  return (
    <span
      aria-hidden="true"
      className={`masking-tape ${variant} ${className}`}
      style={{
        width: `${width}px`,
        transform: `rotate(${rotate}deg)`,
      }}
    />
  );
};

interface StickerBadgeProps {
  label: string;
  bg: string;
  color?: string;
  icon?: FaIconName;
  rotate?: number;
  shape?: 'rect' | 'pill' | 'jagged' | 'tab';
  className?: string;
}

export const StickerBadge: React.FC<StickerBadgeProps> = ({
  label,
  bg,
  color = '#171512',
  icon,
  rotate = 0,
  shape = 'rect',
  className = '',
}) => {
  const shapeClass =
    shape === 'pill'
      ? 'rounded-full px-4 py-1.5'
      : shape === 'jagged'
        ? 'sticker-jagged px-5 py-2'
        : shape === 'tab'
          ? 'rounded-t-md rounded-b-none px-4 py-1.5'
          : 'px-3.5 py-1.5';

  return (
    <span
      className={`inline-flex items-center gap-2 border-2 border-[#171512] font-mono-meta text-xs font-semibold shadow-brutal-sm transition-transform duration-200 hover:-translate-y-0.5 hover:rotate-0 select-none ${shapeClass} ${className}`}
      style={{
        backgroundColor: bg,
        color,
        transform: `rotate(${rotate}deg)`,
      }}
    >
      {icon && <FaIcon name={icon} size={12} />}
      {label}
    </span>
  );
};

interface HandArrowProps {
  direction?: 'right' | 'down-left' | 'down-right' | 'loop';
  className?: string;
  stroke?: string;
}

export const HandArrow: React.FC<HandArrowProps> = ({
  direction = 'right',
  className = '',
  stroke = '#171512',
}) => {
  if (direction === 'down-left') {
    return (
      <svg
        viewBox="0 0 80 70"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <path
          d="M68 8C56 32 38 46 14 50"
          stroke={stroke}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M24 39L11 50L25 58"
          stroke={stroke}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (direction === 'down-right') {
    return (
      <svg
        viewBox="0 0 80 70"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <path
          d="M12 8C24 32 42 46 66 50"
          stroke={stroke}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M56 39L69 50L55 58"
          stroke={stroke}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (direction === 'loop') {
    return (
      <svg
        viewBox="0 0 110 64"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <path
          d="M6 44C26 44 38 14 54 16C70 18 60 44 46 40C32 36 44 10 98 22"
          stroke={stroke}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M88 13L100 22L87 30"
          stroke={stroke}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 90 36" fill="none" className={className} aria-hidden="true">
      <path
        d="M4 22C24 10 58 10 82 20"
        stroke={stroke}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M72 10L84 21L70 28"
        stroke={stroke}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

interface HandwrittenSquiggleProps {
  className?: string;
  stroke?: string;
}

export const HandwrittenSquiggle: React.FC<HandwrittenSquiggleProps> = ({
  className = '',
  stroke = '#F04C91',
}) => (
  <svg viewBox="0 0 180 18" fill="none" className={className} aria-hidden="true">
    <path
      d="M2 10C14 2 24 16 36 8C48 0 60 15 72 8C84 1 96 15 108 8C120 1 132 15 144 8C156 1 168 14 178 9"
      stroke={stroke}
      strokeWidth="3.2"
      strokeLinecap="round"
    />
  </svg>
);

interface SectionStampProps {
  eyebrow: string;
  title: string;
  accent?: 'yellow' | 'pink' | 'blue' | 'mint';
  outlined?: boolean;
  align?: 'center' | 'left';
}

export const SectionStamp: React.FC<SectionStampProps> = ({
  eyebrow,
  title,
  accent = 'yellow',
  outlined = true,
  align = 'center',
}) => {
  const accentHex =
    accent === 'pink'
      ? '#F04C91'
      : accent === 'blue'
        ? '#3157D5'
        : accent === 'mint'
          ? '#A9DDC6'
          : '#F6CB43';

  return (
    <div className={align === 'center' ? 'text-center' : 'text-left'}>
      <p className="font-hand text-2xl md:text-3xl font-semibold text-[#171512] mb-1">
        {eyebrow}
      </p>
      <div className="relative inline-block">
        {outlined ? (
          <div className="relative border-2 border-[#171512] bg-[#F7F6F2] px-6 md:px-10 py-2 md:py-3 shadow-brutal">
            <span
              aria-hidden="true"
              className="absolute -top-2.5 -left-2.5 h-5 w-5 rounded-full border-2 border-[#171512]"
              style={{ backgroundColor: accentHex }}
            />
            <span
              aria-hidden="true"
              className="absolute -bottom-2 -right-2 h-4 w-4 rotate-12 border-2 border-[#171512] bg-[#171512]"
            />
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl leading-none tracking-tight text-[#171512]">
              {title}
            </h2>
          </div>
        ) : (
          <h2 className="font-display text-5xl sm:text-6xl md:text-7xl leading-none text-[#171512]">
            {title}
          </h2>
        )}
      </div>
    </div>
  );
};
