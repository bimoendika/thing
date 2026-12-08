import type { Dir } from '@/types';

export function Chicken({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 92" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="chicken-body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.58" stopColor="#F3F8FA" />
          <stop offset="1" stopColor="#B8D5DC" />
        </linearGradient>
        <linearGradient id="chicken-wing" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#B9D8E0" />
        </linearGradient>
        <linearGradient id="chicken-comb" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FF7580" />
          <stop offset="1" stopColor="#D72F51" />
        </linearGradient>
        <linearGradient id="chicken-beak" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFD36A" />
          <stop offset="1" stopColor="#E58B18" />
        </linearGradient>
      </defs>
      <ellipse cx="40" cy="84" rx="24" ry="5" fill="rgba(21,36,34,0.28)" />
      <path d="M20 48 L20 69 L28 82 L54 82 L63 67 L62 47 Z" fill="url(#chicken-body)" stroke="#173B47" strokeWidth="3" strokeLinejoin="round" />
      <path d="M25 51 L31 51 L30 70 L35 78 L29 78 L23 68 Z" fill="#FFFFFF" opacity=".72" />
      <path d="M28 54 L45 54 L52 67 L42 74 L27 68 Z" fill="url(#chicken-wing)" stroke="#94BAC5" strokeWidth="1.2" />
      <path d="M32 57 Q38 59 45 67" fill="none" stroke="#FFFFFF" strokeWidth="2" opacity=".75" />
      <path d="M50 61 Q57 55 63 63 Q57 70 49 69" fill="url(#chicken-wing)" stroke="#173B47" strokeWidth="2.5" />
      <path d="M19 47 Q21 27 41 25 Q61 27 63 47 L57 56 L27 56 Z" fill="url(#chicken-body)" stroke="#173B47" strokeWidth="3" />
      <path d="M27 32 Q32 28 39 28 L31 48 L24 47 Z" fill="#FFFFFF" opacity=".78" />
      <path d="M39 26 Q38 17 44 19 Q48 10 53 19 Q61 14 60 26" fill="url(#chicken-comb)" stroke="#173B47" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M43 17 Q48 13 52 19" fill="none" stroke="#FFADB0" strokeWidth="2" strokeLinecap="round" opacity=".8" />
      <path d="M58 39 L73 45 L58 51 Z" fill="url(#chicken-beak)" stroke="#173B47" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M61 43 L68 45" stroke="#FFE08A" strokeWidth="2" strokeLinecap="round" />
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

interface LogSpriteProps {
  dir: Dir;
}

export function LogSprite({ dir }: LogSpriteProps) {
  return (
    <div className={'voxel-log' + (dir === 'LEFT' ? ' voxel-log-flipped' : '')}>
      <span className="log-shadow" />
      <span className="log-body">
        <span className="log-grain log-grain-a" />
        <span className="log-grain log-grain-b" />
        <span className="log-grain log-grain-c" />
        <span className="log-highlight" />
        <span className="log-ring" />
      </span>
      <span className="log-arrow">▶</span>
    </div>
  );
}

export function VehicleSprite({ dir, type, honk }: VehicleSpriteProps) {
  const facingRight = dir === 'RIGHT';
  const palette = type === 'car'
    ? { body: '#19B9E8', shadow: '#087FA8', roof: '#DDF8FF', highlight: '#7DEBFF' }
    : { body: '#F4B31C', shadow: '#B87908', roof: '#FFF6D0', highlight: '#FFE990' };
  return (
    <div
      className={'voxel-vehicle ' + (type === 'truck' ? 'voxel-truck' : 'voxel-car') + (honk ? ' vehicle-honk' : '')}
      style={{ transform: facingRight ? 'scaleX(1)' : 'scaleX(-1)' }}
    >
      <span className="vehicle-shadow" />
      <span
        className="vehicle-body"
        style={{
          backgroundImage: 'linear-gradient(145deg, ' + palette.highlight + ' 0%, ' + palette.body + ' 46%, ' + palette.shadow + ' 100%)',
          borderBottomColor: palette.shadow,
        }}
      />
      <span className="vehicle-body-highlight" />
      <span className="vehicle-cabin" style={{ backgroundImage: 'linear-gradient(135deg, #FFFFFF 0%, ' + palette.roof + ' 70%, #A7CBD4 100%)' }} />
      <span className="vehicle-cabin-highlight" />
      <span className="vehicle-window vehicle-window-left" />
      <span className="vehicle-window vehicle-window-right" />
      <span className="vehicle-window-glint" />
      <span className="vehicle-headlight" />
      <span className="vehicle-bumper" />
      <span className="vehicle-wheel vehicle-wheel-left" />
      <span className="vehicle-wheel vehicle-wheel-right" />
      {type === 'truck' && <span className="vehicle-cargo" style={{ backgroundImage: 'linear-gradient(135deg, #FFFFFF 0%, ' + palette.roof + ' 68%, #A7CBD4 100%)' }} />}
      <span className="vehicle-arrow">▶</span>
    </div>
  );
}
