
import { GameState, BuildingType, TroopType, Building, PlacedBuilding } from './types';

export const GRID_SIZE = 12;
export const TICK_RATE = 2000; // ms

export const INITIAL_GAME_STATE: GameState = {
  resources: {
    gold: 500,
    elixir: 500,
  },
  buildings: [
    {
      id: 'th1',
      type: BuildingType.TownHall,
      level: 1,
      position: { x: Math.floor(GRID_SIZE / 2), y: Math.floor(GRID_SIZE / 2) },
    },
  ],
  troops: {
    [TroopType.Barbarian]: 0,
    [TroopType.Archer]: 0,
  },
};

type BuildingDetails = {
  [key in BuildingType]: {
    name: string;
    maxLevel: number;
    cost: { gold: number, elixir: number }[];
  } & ({ productionRate: number[] } | {});
};

export const BUILDING_DETAILS: BuildingDetails = {
  [BuildingType.TownHall]: {
    name: 'Town Hall',
    maxLevel: 5,
    cost: [
      { gold: 0, elixir: 0 }, // Level 1 is free
      { gold: 1000, elixir: 0 },
      { gold: 2500, elixir: 0 },
      { gold: 5000, elixir: 0 },
      { gold: 10000, elixir: 0 },
    ],
  },
  [BuildingType.GoldMine]: {
    name: 'Gold Mine',
    maxLevel: 5,
    cost: [
      { gold: 0, elixir: 150 },
      { gold: 0, elixir: 300 },
      { gold: 0, elixir: 700 },
      { gold: 0, elixir: 1500 },
      { gold: 0, elixir: 3000 },
    ],
    productionRate: [200, 400, 800, 1600, 3000], // per hour
  },
  [BuildingType.ElixirCollector]: {
    name: 'Elixir Collector',
    maxLevel: 5,
    cost: [
      { gold: 150, elixir: 0 },
      { gold: 300, elixir: 0 },
      { gold: 700, elixir: 0 },
      { gold: 1500, elixir: 0 },
      { gold: 3000, elixir: 0 },
    ],
    productionRate: [200, 400, 800, 1600, 3000], // per hour
  },
  [BuildingType.Barracks]: {
    name: 'Barracks',
    maxLevel: 3,
    cost: [
      { gold: 200, elixir: 0 },
      { gold: 500, elixir: 0 },
      { gold: 1200, elixir: 0 },
    ],
  },
};
