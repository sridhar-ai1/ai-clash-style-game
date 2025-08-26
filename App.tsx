
import React, { useState, useEffect, useCallback } from 'react';
import { GameState, Building, BuildingType, TroopType, Position, PlacedBuilding } from './types';
import { INITIAL_GAME_STATE, BUILDING_DETAILS, GRID_SIZE, TICK_RATE } from './constants';
import GameBoard from './components/GameBoard';
import ResourceDisplay from './components/ResourceDisplay';
import BuildingMenu from './components/BuildingMenu';
import BuildingInfoPanel from './components/BuildingInfoPanel';
import TroopTrainingPanel from './components/TroopTrainingPanel';
import AttackPanel from './components/AttackPanel';

export default function App(): React.ReactNode {
  const [gameState, setGameState] = useState<GameState>(INITIAL_GAME_STATE);
  const [placingBuilding, setPlacingBuilding] = useState<Building | null>(null);
  const [selectedBuildingId, setSelectedBuildingId] = useState<string | null>(null);

  const produceResources = useCallback(() => {
    setGameState(prev => {
      let goldProduction = 0;
      let elixirProduction = 0;

      prev.buildings.forEach(b => {
        const details = BUILDING_DETAILS[b.type];
        if ('productionRate' in details) {
          if (b.type === BuildingType.GoldMine) {
            goldProduction += details.productionRate[b.level - 1] / (3600 / (TICK_RATE / 1000));
          } else if (b.type === BuildingType.ElixirCollector) {
            elixirProduction += details.productionRate[b.level - 1] / (3600 / (TICK_RATE / 1000));
          }
        }
      });

      return {
        ...prev,
        resources: {
          gold: prev.resources.gold + goldProduction,
          elixir: prev.resources.elixir + elixirProduction,
        }
      };
    });
  }, []);

  useEffect(() => {
    const interval = setInterval(produceResources, TICK_RATE);
    return () => clearInterval(interval);
  }, [produceResources]);

  const handleStartPlacing = (type: BuildingType) => {
    if (placingBuilding) return;
    const details = BUILDING_DETAILS[type];
    if (gameState.resources.gold >= details.cost[0].gold && gameState.resources.elixir >= details.cost[0].elixir) {
      setPlacingBuilding({ type, level: 1 });
      setSelectedBuildingId(null);
    } else {
      alert("Not enough resources!");
    }
  };

  const handlePlaceBuilding = (pos: Position) => {
    if (!placingBuilding) return;

    const isOccupied = gameState.buildings.some(b => b.position.x === pos.x && b.position.y === pos.y);
    if (isOccupied) {
      alert("This space is occupied!");
      return;
    }

    const details = BUILDING_DETAILS[placingBuilding.type];
    const cost = details.cost[0];

    if (gameState.resources.gold >= cost.gold && gameState.resources.elixir >= cost.elixir) {
      setGameState(prev => ({
        ...prev,
        buildings: [...prev.buildings, { ...placingBuilding, id: `building_${Date.now()}`, position: pos } as PlacedBuilding],
        resources: {
          gold: prev.resources.gold - cost.gold,
          elixir: prev.resources.elixir - cost.elixir,
        },
      }));
      setPlacingBuilding(null);
    } else {
      alert("Something went wrong with resource check.");
    }
  };

  const handleSelectBuilding = (id: string) => {
    setSelectedBuildingId(id);
    setPlacingBuilding(null);
  };

  const handleDeselect = () => {
    setSelectedBuildingId(null);
    setPlacingBuilding(null);
  };

  const handleUpgradeBuilding = (id: string) => {
    const building = gameState.buildings.find(b => b.id === id);
    if (!building) return;

    const details = BUILDING_DETAILS[building.type];
    if (building.level >= details.maxLevel) {
      alert("Max level reached!");
      return;
    }

    const cost = details.cost[building.level];
    if (gameState.resources.gold >= cost.gold && gameState.resources.elixir >= cost.elixir) {
      setGameState(prev => ({
        ...prev,
        buildings: prev.buildings.map(b => b.id === id ? { ...b, level: b.level + 1 } : b),
        resources: {
          gold: prev.resources.gold - cost.gold,
          elixir: prev.resources.elixir - cost.elixir,
        },
      }));
    } else {
      alert("Not enough resources to upgrade!");
    }
  };

  const handleTrainTroops = (troopType: TroopType, amount: number) => {
    // Simplified: troops are trained instantly
    const troopCost = (troopType === TroopType.Barbarian ? 10 : 20) * amount;
    if (gameState.resources.elixir >= troopCost) {
      setGameState(prev => ({
        ...prev,
        troops: {
          ...prev.troops,
          [troopType]: prev.troops[troopType] + amount,
        },
        resources: {
          ...prev.resources,
          elixir: prev.resources.elixir - troopCost,
        }
      }));
    } else {
      alert("Not enough elixir to train troops!");
    }
  };

  const handleAttackComplete = (gold: number, elixir: number) => {
    setGameState(prev => ({
      ...prev,
      // All troops are used in the attack
      troops: {
        [TroopType.Barbarian]: 0,
        [TroopType.Archer]: 0,
      },
      resources: {
        gold: prev.resources.gold + gold,
        elixir: prev.resources.elixir + elixir,
      }
    }));
  };

  const selectedBuilding = gameState.buildings.find(b => b.id === selectedBuildingId);

  return (
    <div className="min-h-screen bg-cover bg-center bg-no-repeat p-4 flex flex-col items-center" style={{backgroundImage: "url('https://picsum.photos/seed/gamebg/1920/1080')"}}>
      <div className="w-full max-w-7xl mx-auto bg-slate-900/70 backdrop-blur-sm rounded-xl shadow-2xl p-4">
        <header className="flex justify-between items-center mb-4">
          <h1 className="text-4xl font-bold text-yellow-300 tracking-wider" style={{fontFamily: 'serif', textShadow: '2px 2px 4px #000'}}>Clash of Clones</h1>
          <ResourceDisplay resources={gameState.resources} />
        </header>
        
        <main className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          <div className="lg:col-span-3">
            <GameBoard
              size={GRID_SIZE}
              buildings={gameState.buildings}
              placingBuilding={placingBuilding}
              onCellClick={handlePlaceBuilding}
              onBuildingClick={handleSelectBuilding}
              onBoardClick={handleDeselect}
            />
          </div>
          
          <aside className="bg-slate-800/80 p-4 rounded-lg shadow-inner h-full flex flex-col justify-between">
            <div>
              {selectedBuilding ? (
                <BuildingInfoPanel 
                  building={selectedBuilding}
                  onUpgrade={handleUpgradeBuilding} 
                  onClose={handleDeselect} 
                  resources={gameState.resources}
                />
              ) : (
                <BuildingMenu 
                  onSelectBuilding={handleStartPlacing}
                  resources={gameState.resources}
                />
              )}
            </div>
            <div className="mt-auto pt-4 border-t border-slate-600">
              <TroopTrainingPanel
                troops={gameState.troops}
                resources={gameState.resources}
                onTrain={handleTrainTroops}
              />
            </div>
          </aside>
        </main>

        <footer className="mt-4">
            <AttackPanel 
                troops={gameState.troops}
                onAttackComplete={handleAttackComplete}
            />
        </footer>
      </div>
    </div>
  );
}
