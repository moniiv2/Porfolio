import React from 'react';
import { FA_ICONS, type FaIconName } from '../data/faIcons';

interface FaIconProps {
  name: FaIconName;
  className?: string;
  size?: number | string;
  title?: string;
  style?: React.CSSProperties;
  'aria-hidden'?: boolean;
}

/**
 * Renders icons extracted directly from Monisola's downloaded
 * FontAwesome Free 7.3.1 Desktop SVG collection.
 */
export const FaIcon: React.FC<FaIconProps> = ({
  name,
  className = '',
  size,
  title,
  style,
  'aria-hidden': ariaHidden,
}) => {
  const icon = FA_ICONS[name];
  const dimension = size !== undefined ? (typeof size === 'number' ? `${size}px` : size) : undefined;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={icon.viewBox}
      width={dimension ?? '1em'}
      height={dimension ?? '1em'}
      fill="currentColor"
      className={`inline-block shrink-0 ${className}`}
      style={style}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : (ariaHidden ?? true)}
    >
      {title ? <title>{title}</title> : null}
      {icon.paths.map((d, idx) => (
        <path key={idx} d={d} />
      ))}
    </svg>
  );
};
