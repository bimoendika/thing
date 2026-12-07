import { Flag, Triangle } from 'lucide-react';
import type { Level } from '@/types';

const GRID_COLS = 5;
const GRID_ROWS = 6;

interface GameBoardProps {
  level: Level;
  shake: boolean;
  goalReached: boolean;
}

function isRoad(level: Level, y: number) {
  return level.roadRows.includes(y);
}

function GrassDecoration({ x, y }: { x: number; y: number }) {
  const variant = (x * 7 + y * 5) % 5;
  if (variant === 0) {
    return (
      <div className="voxel-tree" aria-hidden="true">
        <span className="tree-crown">
          <span className="tree-leaf tree-leaf-a" />
          <span className="tree-leaf tree-leaf-b" />
          <span className="tree-leaf tree-leaf-c" />
          <span className="tree-crown-glint" />
        </span>
        <span className="tree-trunk" />
        <span className="tree-trunk-highlight" />
      </div>
    );
  }
  if (variant === 1 || variant === 3) {
    return (
      <span className="voxel-shrub" aria-hidden="true">
        <span className="shrub-leaf shrub-leaf-a" />
        <span className="shrub-leaf shrub-leaf-b" />
        <span className="shrub-glint" />
      </span>
    );
  }
  if (variant === 2) {
    return (
      <span className="voxel-rock" aria-hidden="true">
        <span className="rock-glint" />
        <span className="rock-facet" />
      </span>
    );
  }
  return <span className="grass-blades" aria-hidden="true" />;
}

function GoalMarker({ active }: { active: boolean }) {
  return (
    <div className={'goal-marker ' + (active ? 'goal-marker-active' : '')}>
      <span className="goal-pole" />
      <span className="goal-flag">
        <span />
        <span />
        <span />
        <span />
      </span>
      <Flag className="goal-icon" fill="currentColor" strokeWidth={2.5} />
    </div>
  );
}

export default function GameBoard({ level, shake, goalReached }: GameBoardProps) {
  const cells = [];
  for (let y = 0; y < GRID_ROWS; y++) {
    for (let x = 0; x < GRID_COLS; x++) {
      const road = isRoad(level, y);
      const rock = level.rocks.some((r) => r.x === x && r.y === y);
      const isStart = level.start.x === x && level.start.y === y;
      const isGoal = level.goal.x === x && level.goal.y === y;
      const laneAbove = isRoad(level, y - 1);
      const laneBelow = isRoad(level, y + 1);
      const roadEdge = road && (!laneAbove || !laneBelow);

      cells.push(
        <div
          key={x + ',' + y}
          className={'voxel-tile ' + (road ? 'voxel-road' : 'voxel-grass') + (roadEdge ? ' road-edge' : '')}
        >
          {!road && <GrassDecoration x={x} y={y} />}
          {road && (
            <>
              <span className="road-lane-mark road-lane-mark-left" />
              <span className="road-lane-mark road-lane-mark-right" />
              <span className={'road-direction ' + (y % 2 === 0 ? 'road-direction-right' : 'road-direction-left')}>
                {y % 2 === 0 ? '›' : '‹'}
              </span>
            </>
          )}
          {rock && (
            <div className="voxel-boulder" aria-label="Batu penghalang">
              <span className="boulder-highlight" />
              <span className="boulder-facet" />
              <span className="boulder-shadow" />
            </div>
          )}
          {isGoal && <GoalMarker active={goalReached} />}
          {isStart && !isGoal && <span className="start-pad" aria-hidden="true" />}
        </div>
      );
    }
  }

  return (
    <div className={'crossy-board ' + (shake ? 'animate-shake' : '')}>
      <div className="board-skyline board-skyline-top" aria-hidden="true" />
      <div
        className="voxel-grid"
        style={{ gridTemplateColumns: 'repeat(' + GRID_COLS + ', minmax(0, 1fr))' }}
      >
        {cells}
      </div>
      <div className="board-skyline board-skyline-bottom" aria-hidden="true" />
      {level.roadRows.length > 0 && (
        <div className="board-road-legend">
          <span><Triangle className="w-3 h-3 rotate-180" fill="currentColor" /> KIRI</span>
          <span>JALAN KENDARAAN</span>
          <span>KANAN <Triangle className="w-3 h-3" fill="currentColor" /></span>
        </div>
      )}
    </div>
  );
}
