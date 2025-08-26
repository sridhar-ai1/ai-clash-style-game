
import React, { useState } from 'react';
import { Troops, TroopType, Resources } from '../types';
import { TroopIcon, ElixirIcon } from './IconComponents';

interface TroopTrainingPanelProps {
  troops: Troops;
  resources: Resources;
  onTrain: (troopType: TroopType, amount: number) => void;
}

const troopDetails = {
    [TroopType.Barbarian]: { name: 'Barbarian', cost: 10 },
    [TroopType.Archer]: { name: 'Archer', cost: 20 },
}

export default function TroopTrainingPanel({ troops, resources, onTrain }: TroopTrainingPanelProps): React.ReactNode {
  const [trainAmount, setTrainAmount] = useState<{ [key in TroopType]: number }>({
      [TroopType.Barbarian]: 1,
      [TroopType.Archer]: 1,
  });

  const handleAmountChange = (type: TroopType, value: string) => {
    const amount = parseInt(value, 10);
    if (!isNaN(amount) && amount >= 0) {
      setTrainAmount(prev => ({ ...prev, [type]: amount }));
    }
  };
  
  return (
    <div>
        <h3 className="text-lg font-bold mb-2 text-cyan-300">Your Army</h3>
        <div className="flex justify-around mb-4">
            <div className="text-center">
                <TroopIcon type={TroopType.Barbarian} className="text-3xl"/>
                <p>{troops.Barbarian}</p>
            </div>
            <div className="text-center">
                <TroopIcon type={TroopType.Archer} className="text-3xl"/>
                <p>{troops.Archer}</p>
            </div>
        </div>

        <h3 className="text-lg font-bold mb-2 text-cyan-300">Train Troops</h3>
        <div className="space-y-2">
            {Object.values(TroopType).map(type => {
                const details = troopDetails[type];
                const totalCost = details.cost * trainAmount[type];
                const canAfford = resources.elixir >= totalCost;
                return (
                    <div key={type} className="flex items-center justify-between bg-slate-700/50 p-2 rounded">
                        <div className="flex items-center">
                           <TroopIcon type={type} className="text-2xl mr-2"/>
                           <span>{details.name}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <input
                                type="number"
                                value={trainAmount[type]}
                                onChange={e => handleAmountChange(type, e.target.value)}
                                className="w-16 bg-slate-800 text-white rounded p-1 text-center"
                                min="1"
                            />
                            <button
                                onClick={() => onTrain(type, trainAmount[type])}
                                disabled={!canAfford || trainAmount[type] <= 0}
                                className="bg-blue-600 text-white font-semibold px-3 py-1 text-sm rounded hover:bg-blue-500 disabled:bg-gray-500 disabled:cursor-not-allowed"
                            >
                                Train
                            </button>
                        </div>
                    </div>
                )
            })}
        </div>
    </div>
  );
}
