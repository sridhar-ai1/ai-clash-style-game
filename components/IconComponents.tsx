
import React from 'react';
import { BuildingType, TroopType } from '../types';

export const GoldIcon = ({ className }: { className?: string }): React.ReactNode => (
  <svg className={`inline-block ${className}`} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-12h2v4h-2zm0 6h2v2h-2z" fill="#facc15"/>
  </svg>
);

export const ElixirIcon = ({ className }: { className?: string }): React.ReactNode => (
  <svg className={`inline-block ${className}`} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2C9.24 2 7 4.24 7 7c0 2.24 1.76 4.09 4 4.43V19c0 .55.45 1 1 1s1-.45 1-1v-7.57c2.24-.34 4-2.19 4-4.43 0-2.76-2.24-5-5-5zm0 7c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3z" fill="#f472b6"/>
  </svg>
);

export const BuildingIcon = ({ type, className }: { type: BuildingType; className?: string }): React.ReactNode => {
  const baseClass = `w-full h-full ${className}`;
  switch (type) {
    case BuildingType.TownHall:
      return <div className={`${baseClass} bg-red-600 border-2 border-red-800 rounded-sm flex items-center justify-center text-xs text-white`}>TH</div>;
    case BuildingType.GoldMine:
      return <div className={`${baseClass} bg-yellow-500 border-2 border-yellow-700 rounded-full flex items-center justify-center text-xs text-black`}>G</div>;
    case BuildingType.ElixirCollector:
      return <div className={`${baseClass} bg-pink-500 border-2 border-pink-700 rounded-lg flex items-center justify-center text-xs text-white`}>E</div>;
    case BuildingType.Barracks:
      return <div className={`${baseClass} bg-gray-600 border-2 border-gray-800 rounded-sm flex items-center justify-center text-xs text-white`}>B</div>;
    default:
      return null;
  }
};

export const TroopIcon = ({ type, className }: { type: TroopType, className?: string }): React.ReactNode => {
  const baseClass = `inline-block ${className}`;
  switch(type) {
    case TroopType.Barbarian:
      return <span className={baseClass}>⚔️</span>;
    case TroopType.Archer:
      return <span className={baseClass}>🏹</span>;
    default:
      return null;
  }
};
