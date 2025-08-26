
import React from 'react';
import { PlacedBuilding, Resources } from '../types';
import { BUILDING_DETAILS } from '../constants';
import { BuildingIcon, GoldIcon, ElixirIcon } from './IconComponents';

interface BuildingInfoPanelProps {
  building: PlacedBuilding;
  onUpgrade: (id: string) => void;
  onClose: () => void;
  resources: Resources;
}

export default function BuildingInfoPanel({ building, onUpgrade, onClose, resources }: BuildingInfoPanelProps): React.ReactNode {
  const details = BUILDING_DETAILS[building.type];
  const isMaxLevel = building.level >= details.maxLevel;
  const upgradeCost = !isMaxLevel ? details.cost[building.level] : { gold: 0, elixir: 0 };
  const canAffordUpgrade = resources.gold >= upgradeCost.gold && resources.elixir >= upgradeCost.elixir;

  return (
    <div className="relative">
        <button onClick={onClose} className="absolute top-0 right-0 text-gray-400 hover:text-white">&times;</button>
        <h2 className="text-xl font-bold mb-2 text-cyan-300">{details.name} (Level {building.level})</h2>
        <div className="flex justify-center my-4">
            <div className="w-24 h-24">
                <BuildingIcon type={building.type} />
            </div>
        </div>
        
        {isMaxLevel ? (
            <p className="text-center text-green-400">Max Level Reached</p>
        ) : (
            <div>
                <h3 className="font-semibold mb-2">Upgrade to Level {building.level + 1}</h3>
                <div className="bg-slate-700/50 p-3 rounded-lg mb-4">
                    <p className="text-sm mb-1">Cost:</p>
                    <div className="flex justify-center space-x-6">
                        <div className="flex items-center">
                            <GoldIcon className="w-5 h-5 mr-1.5"/> 
                            <span className={resources.gold < upgradeCost.gold ? 'text-red-400' : 'text-yellow-300'}>{upgradeCost.gold}</span>
                        </div>
                        <div className="flex items-center">
                            <ElixirIcon className="w-5 h-5 mr-1.5"/> 
                            <span className={resources.elixir < upgradeCost.elixir ? 'text-red-400' : 'text-pink-400'}>{upgradeCost.elixir}</span>
                        </div>
                    </div>
                </div>
                <button
                    onClick={() => onUpgrade(building.id)}
                    disabled={!canAffordUpgrade}
                    className="w-full bg-green-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-500 disabled:bg-gray-500 disabled:cursor-not-allowed transition-colors"
                >
                    Upgrade
                </button>
            </div>
        )}
    </div>
  );
}
