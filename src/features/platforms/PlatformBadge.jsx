import { useSelector } from 'react-redux';
import { selectAllPlatforms } from '../../features/platforms/platformsSlice';

/**
 * PlatformBadge — renders a color-coded badge for a given platformId
 * Reads directly from the Redux store (no prop drilling needed)
 */
export default function PlatformBadge({ platformId, size = 'sm' }) {
  const platforms = useSelector(selectAllPlatforms);
  const platform = platforms.find((p) => p.id === platformId);

  if (!platform) return null;

  const sizes = {
    sm: { fontSize: '0.7rem', padding: '2px 8px', iconSize: '0.75rem' },
    md: { fontSize: '0.8rem', padding: '4px 12px', iconSize: '0.9rem' },
    lg: { fontSize: '0.9rem', padding: '6px 16px', iconSize: '1rem' },
  };
  const s = sizes[size];

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '4px',
        background: `${platform.color}22`,
        color: platform.color,
        border: `1px solid ${platform.color}55`,
        borderRadius: '20px',
        padding: s.padding,
        fontSize: s.fontSize,
        fontWeight: 600,
        letterSpacing: '0.02em',
        whiteSpace: 'nowrap',
      }}
    >
      <span style={{ fontSize: s.iconSize }}>{platform.icon}</span>
      {platform.name}
    </span>
  );
}
