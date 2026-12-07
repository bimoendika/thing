import type { Dir } from '@/types';

export function Chicken({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 92" className={className} aria-hidden="true">
      <ellipse cx="40" cy="84" rx="24" ry="5" fill="rgba(21,36,34,0.28)" />
      <path d="M20 48 L20 69 L28 82 L54 82 L63 67 L62 47 Z" fill="#F8FAFC" stroke="#173B47" strokeWidth="3" strokeLinejoin="round" />
      <path d="M28 54 L45 54 L52 67 L42 74 L27 68 Z" fill="#DCECF1" />
      <path d="M50 61 Q57 55 63 63 Q57 70 49 69" fill="#FFFFFF" stroke="#173B47" strokeWidth="2.5" />
      <path d="M19 47 Q21 27 41 25 Q61 27 63 47 L57 56 L27 56 Z" fill="#FFFFFF" stroke="#173B47" strokeWidth="3" />
      <path d="M39 26 Q38 17 44 19 Q48 10 53 19 Q61 14 60 26" fill="#F0445D" stroke="#173B47" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M58 39 L73 45 L58 51 Z" fill="#F6A928" stroke="#173B47" strokeWidth="2.5" strokeLinejoin="round" />
      <circle cx="50" cy="36" r="4" fill="#172A35" />
      <circle cx="51.5" cy="34.5" r="1.4" fill="white" />
      <path d="M28 82 L24 90 M49 82 L54 90" stroke="#F6A928" strokeWidth="4" strokeLinecap="round" />
      <path d="M19 90 L29 90 M49 90 L59 90" stroke="#173B47" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

interface VehicleSpriteProps {
  dir: Dir;
  type: 'car' | 'truck';
  honk?: boolean;
}

export function VehicleSprite({ dir, type, honk }: VehicleSpriteProps) {
  const facingRight = dir === 'RIGHT';
  const palette = type === 'car'
    ? { body: '#19B9E8', shadow: '#087FA8', roof: '#DDF8FF' }
    : { body: '#F4B31C', shadow: '#B87908', roof: '#FFF6D0' };
  return (
    <div
      className={'voxel-vehicle ' + (type === 'truck' ? 'voxel-truck' : 'voxel-car') + (honk ? ' vehicle-honk' : '')}
      style={{ transform: facingRight ? 'scaleX(1)' : 'scaleX(-1)' }}
    >
      <span className="vehicle-shadow" />
      <span className="vehicle-body" style={{ backgroundColor: palette.body, borderBottomColor: palette.shadow }} />
      <span className="vehicle-cabin" style={{ backgroundColor: palette.roof }} />
      <span className="vehicle-window vehicle-window-left" />
      <span className="vehicle-window vehicle-window-right" />
      <span className="vehicle-headlight" />
      <span className="vehicle-wheel vehicle-wheel-left" />
      <span className="vehicle-wheel vehicle-wheel-right" />
      {type === 'truck' && <span className="vehicle-cargo" style={{ backgroundColor: palette.roof }} />}
      <span className="vehicle-arrow">▶</span>
    </div>
  );
}
