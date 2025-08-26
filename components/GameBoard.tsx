
import React, { useState } from 'react';
import { PlacedBuilding, Position, Building } from '../types';
import { BuildingIcon } from './IconComponents';

interface GameBoardProps {
  size: number;
  buildings: PlacedBuilding[];
  placingBuilding: Building | null;
  onCellClick: (pos: Position) => void;
  onBuildingClick: (id: string) => void;
  onBoardClick: () => void;
}

export default function GameBoard({ size, buildings, placingBuilding, onCellClick, onBuildingClick, onBoardClick }: GameBoardProps): React.ReactNode {
  const [hoverPos, setHoverPos] = useState<Position | null>(null);

  const cells = Array.from({ length: size * size }, (_, i) => {
    const x = i % size;
    const y = Math.floor(i / size);
    return { x, y };
  });

  const buildingsMap = new Map<string, PlacedBuilding>();
  buildings.forEach(b => buildingsMap.set(`${b.position.x}-${b.position.y}`, b));

  return (
    <div 
        className="grid bg-green-800/50 p-2 rounded-lg aspect-square"
        style={{ gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))` }}
        onMouseLeave={() => setHoverPos(null)}
        onClick={(e) => {
            if (e.target === e.currentTarget) {
                onBoardClick();
            }
        }}
    >
      {cells.map(({ x, y }) => {
        const building = buildingsMap.get(`${x}-${y}`);
        const isHovering = hoverPos?.x === x && hoverPos?.y === y;

        return (
          <div
            key={`${x}-${y}`}
            className="relative aspect-square border border-green-700/50 flex items-center justify-center cursor-pointer"
            onClick={() => {
                if (building) {
                    onBuildingClick(building.id);
                } else if(placingBuilding) {
                    onCellClick({ x, y });
                }
            }}
            onMouseEnter={() => setHoverPos({ x, y })}
          >
            {building ? (
              <div className="w-10/12 h-10/12 transition-transform duration-200 hover:scale-110">
                  <BuildingIcon type={building.type} />
                  <span className="absolute -top-1 -right-1 bg-slate-900 text-white text-xs rounded-full px-1.5 py-0.5 border border-slate-500">{building.level}</span>
              </div>
            ) : (
                placingBuilding && isHovering && (
                    <div className="w-10/12 h-10/12 opacity-50">
                        <BuildingIcon type={placingBuilding.type} />
                    </div>
                )
            )}
          </div>
        );
      })}
    </div>
  );
}
