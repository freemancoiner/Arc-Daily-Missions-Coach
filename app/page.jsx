"use client";

import { useState } from "react";

export default function Home() {
  const [points, setPoints] = useState("");
  const [missions, setMissions] = useState([]);
  const [advice, setAdvice] = useState("");
  const [generated, setGenerated] = useState(false);

  const generateMissions = () => {
    const p = Number(points) || 0;

    let newMissions = [];
    let newAdvice = "";

    if (p < 100) {
      newMissions = [
        "Complete onboarding tasks",
        "Join Arc community discussions",
        "Make 1 meaningful post"
      ];
      newAdvice = "Focus on getting familiar and staying active daily.";
    } else if (p < 300) {
      newMissions = [
        "Attend 1 Arc event",
        "Engage in 3 discussions",
        "Post a progress update"
      ];
      newAdvice = "Consistency matters more than volume.";
    } else if (p < 500) {
      newMissions = [
        "Write a builder insight post",
        "Engage with top contributors",
        "Join active discussions or events"
      ];
      newAdvice = "You’re close to Architect tier — go high-signal.";
    } else {
      newMissions = [
        "Maintain daily activity",
        "Help new users",
        "Share insights/tools"
      ];
      newAdvice = "You’re in Architect range — focus on influence.";
    }

    setMissions(newMissions);
    setAdvice(newAdvice);
    setGenerated(true);
  };

  const progress = Math.min(((Number(points) || 0) / 500) * 100, 100);

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center px-6 py-10">
      <h1 className="text-3xl font-bold mb-2">Arc Daily Missions Coach</h1>

      <p className="text-gray-400 mb-8 text-center">
        Path to 500 points (Arc Architect tier)
      </p>

      <div className="w-full max-w-md bg-zinc-900 p-6 rounded-2xl">
        <input
          type="number"
          value={points}
          onChange={(e) => setPoints(e.target.value)}
          placeholder="Enter your points"
          className="w-full p-3 rounded bg-black border border-zinc-700"
        />

        <button
          onClick={generateMissions}
          className="w-full mt-4 bg-white text-black py-2 rounded font-semibold"
        >
          Generate Missions
        </button>
      </div>

      <div className="w-full max-w-md mt-6">
        <div className="flex justify-between text-sm text-gray-400">
          <span>Progress</span>
          <span>{points || 0}/500</span>
        </div>

        <div className="w-full bg-zinc-800 h-3 rounded-full mt-1">
          <div
            className="bg-green-400 h-3 rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {generated && (
        <div className="w-full max-w-md mt-8 bg-zinc-900 p-6 rounded-2xl">
          <h2 className="text-xl font-semibold mb-4">Today’s Missions</h2>

          <ul className="space-y-2">
            {missions.map((m, i) => (
              <li key={i} className="p-3 bg-black border border-zinc-800 rounded">
                {m}
              </li>
            ))}
          </ul>

          <div className="mt-6 p-4 bg-zinc-800 rounded">
            <p className="text-sm text-gray-300">{advice}</p>
          </div>
        </div>
      )}
    </div>
  );
}