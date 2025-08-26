
export enum BuildingType {
  TownHall = 'TownHall',
  GoldMine = 'GoldMine',
  ElixirCollector = 'ElixirCollector',
  Barracks = 'Barracks',
}

export enum TroopType {
  Barbarian = 'Barbarian',
  Archer = 'Archer',
}

export interface Position {
  x: number;
  y: number;
}

export interface Building {
  type: BuildingType;
  level: number;
}

export interface PlacedBuilding extends Building {
  id: string;
  position: Position;
}

export interface Resources {
  gold: number;
  elixir: number;
}

export interface Troops {
  [TroopType.Barbarian]: number;
  [TroopType.Archer]: number;
}

export interface GameState {
  resources: Resources;
  buildings: PlacedBuilding[];
  troops: Troops;
}

export interface AttackReport {
  narrative: string;
  outcome: string;
  plunderedGold: number;
  plunderedElixir: number;
}
