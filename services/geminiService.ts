
import { GoogleGenAI, Type } from "@google/genai";
import { Troops, AttackReport } from '../types';

if (!process.env.API_KEY) {
    console.error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

export async function generateAttackReport(troops: Troops): Promise<AttackReport | null> {
  const { Barbarian, Archer } = troops;

  if (Barbarian === 0 && Archer === 0) {
      return {
        narrative: "Your troops are not ready! Train some warriors before launching an attack.",
        outcome: "Attack Cancelled",
        plunderedGold: 0,
        plunderedElixir: 0
      };
  }

  const prompt = `
    An army consisting of ${Barbarian} Barbarians and ${Archer} Archers is attacking a goblin village.
    Describe the battle in a short, exciting, and thematic paragraph.
    The total plundered resources should be based on the army size, somewhere between ${Barbarian*50 + Archer*70} and ${Barbarian*100 + Archer*150}.
    Distribute the total plunder between gold and elixir.
    A stronger army should have a better outcome.
  `;

  try {
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    narrative: {
                        type: Type.STRING,
                        description: "The story of the battle.",
                    },
                    outcome: {
                        type: Type.STRING,
                        description: "The result of the battle, e.g., 'Victory!', 'Narrow Escape', 'Crushing Defeat'.",
                    },
                    plunderedGold: {
                        type: Type.INTEGER,
                        description: "The amount of gold stolen from the enemy."
                    },
                    plunderedElixir: {
                        type: Type.INTEGER,
                        description: "The amount of elixir stolen from the enemy."
                    }
                },
                required: ["narrative", "outcome", "plunderedGold", "plunderedElixir"]
            },
        },
    });

    const jsonText = response.text.trim();
    const report = JSON.parse(jsonText) as AttackReport;
    return report;
  } catch (error) {
    console.error("Error generating attack report:", error);
    return null;
  }
}
