
import React from 'react';
import { Resources } from '../types';
import { GoldIcon, ElixirIcon } from './IconComponents';

interface ResourceDisplayProps {
  resources: Resources;
}

export default function ResourceDisplay({ resources }: ResourceDisplayProps): React.ReactNode {
  return (
    <div className="flex items-center space-x-4 bg-slate-800/80 p-2 rounded-lg">
      <div className="flex items-center space-x-2">
        <GoldIcon className="w-8 h-8" />
        <span className="text-xl font-bold text-yellow-300">{Math.floor(resources.gold)}</span>
      </div>
      <div className="flex items-center space-x-2">
        <ElixirIcon className="w-8 h-8" />
        <span className="text-xl font-bold text-pink-400">{Math.floor(resources.elixir)}</span>
      </div>
    </div>
  );
}
