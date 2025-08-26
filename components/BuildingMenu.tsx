
import React from 'react';
import { BuildingType, Resources } from '../types';
import { BUILDING_DETAILS } from '../constants';
import { BuildingIcon, GoldIcon, ElixirIcon } from './IconComponents';

interface BuildingMenuProps {
  onSelectBuilding: (type: BuildingType) => void;
  resources: Resources;
}

export default function BuildingMenu({ onSelectBuilding, resources }: BuildingMenuProps): React.ReactNode {
  const buildableTypes = [BuildingType.GoldMine, BuildingType.ElixirCollector, BuildingType.Barracks];

  return (
    <div>
      <h2 className="text-xl font-bold mb-4 text-cyan-300">Construct Building</h2>
      <div className="space-y-3">
        {buildableTypes.map(type => {
          const details = BUILDING_DETAILS[type];
          const cost = details.cost[0];
          const canAfford = resources.gold >= cost.gold && resources.elixir >= cost.elixir;

          return (
            <button
              key={type}
              onClick={() => onSelectBuilding(type)}
              disabled={!canAfford}
              className={`w-full flex items-center p-2 rounded-lg transition-all ${canAfford ? 'bg-slate-700 hover:bg-slate-600' : 'bg-slate-800 opacity-50 cursor-not-allowed'}`}
            >
              <div className="w-12 h-12 mr-4 flex-shrink-0">
                <BuildingIcon type={type} />
              </div>
              <div className="text-left flex-grow">
                <p className="font-semibold text-lg">{details.name}</p>
                <div className="flex items-center text-sm space-x-4">
                  <div className="flex items-center">
                    <GoldIcon className="w-4 h-4 mr-1"/> 
                    <span className={resources.gold < cost.gold ? 'text-red-400' : 'text-gray-300'}>{cost.gold}</span>
                  </div>
                   <div className="flex items-center">
                    <ElixirIcon className="w-4 h-4 mr-1"/> 
                    <span className={resources.elixir < cost.elixir ? 'text-red-400' : 'text-gray-300'}>{cost.elixir}</span>
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
