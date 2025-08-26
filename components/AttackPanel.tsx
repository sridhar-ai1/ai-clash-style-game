
import React, { useState } from 'react';
import { Troops, AttackReport } from '../types';
import { generateAttackReport } from '../services/geminiService';
import { GoldIcon, ElixirIcon } from './IconComponents';

interface AttackPanelProps {
  troops: Troops;
  onAttackComplete: (gold: number, elixir: number) => void;
}

export default function AttackPanel({ troops, onAttackComplete }: AttackPanelProps): React.ReactNode {
  const [isLoading, setIsLoading] = useState(false);
  const [report, setReport] = useState<AttackReport | null>(null);

  const handleAttack = async () => {
    setIsLoading(true);
    setReport(null);
    const result = await generateAttackReport(troops);
    if (result) {
        setReport(result);
        if (result.outcome !== "Attack Cancelled") {
            onAttackComplete(result.plunderedGold, result.plunderedElixir);
        }
    } else {
        alert("Failed to get a report from the Gemini battle commander. Please try again.");
    }
    setIsLoading(false);
  };

  const hasTroops = troops.Barbarian > 0 || troops.Archer > 0;

  return (
    <div className="bg-slate-800/80 p-4 rounded-lg text-center">
      <h2 className="text-2xl font-bold mb-4 text-red-400">Battle</h2>
      <button
        onClick={handleAttack}
        disabled={isLoading || !hasTroops}
        className="bg-red-600 text-white font-bold py-3 px-8 rounded-lg text-xl hover:bg-red-500 disabled:bg-gray-500 disabled:cursor-not-allowed transition-all transform hover:scale-105"
      >
        {isLoading ? 'Attacking...' : 'Find Opponent & Attack!'}
      </button>
      {!hasTroops && <p className="text-sm text-yellow-400 mt-2">Train troops before attacking.</p>}

      {report && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50" onClick={() => setReport(null)}>
            <div className="bg-slate-800 rounded-xl p-6 max-w-lg w-full shadow-2xl border border-slate-600" onClick={e => e.stopPropagation()}>
                <h3 className="text-2xl font-bold mb-2 text-cyan-300">{report.outcome}</h3>
                <p className="text-gray-300 mb-4">{report.narrative}</p>
                {report.plunderedGold > 0 && (
                    <div className="bg-slate-700/50 p-4 rounded-lg">
                        <h4 className="font-semibold mb-2">Loot Gained:</h4>
                        <div className="flex justify-center space-x-6">
                            <div className="flex items-center text-lg">
                                <GoldIcon className="w-6 h-6 mr-2"/>
                                <span>{report.plunderedGold}</span>
                            </div>
                            <div className="flex items-center text-lg">
                                <ElixirIcon className="w-6 h-6 mr-2"/>
                                <span>{report.plunderedElixir}</span>
                            </div>
                        </div>
                    </div>
                )}
                <button
                    onClick={() => setReport(null)}
                    className="mt-6 w-full bg-blue-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-500 transition-colors"
                >
                    Close
                </button>
            </div>
        </div>
      )}
    </div>
  );
}
