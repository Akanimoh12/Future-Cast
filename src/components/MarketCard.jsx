import { useState } from "react";
import { ArrowUpIcon, ArrowDownIcon } from "@heroicons/react/24/solid";

export default function MarketCard({ marketId, economicData, onPlaceBet }) {
  const [betAmount, setBetAmount] = useState(0);
  const [isYes, setIsYes] = useState(true);

  return (
    <div className="bg-white p-4 rounded-lg shadow">
      <h3 className="text-lg font-semibold">Will S&P 500 Rise Tomorrow?</h3>
      <p className="text-gray-600">Latest: ${economicData?.latest.close || "Loading..."}</p>
      <div className="flex space-x-4 my-4">
        <button
          onClick={() => setIsYes(true)}
          className={`flex items-center space-x-2 p-2 rounded ${isYes ? "bg-green-500 text-white" : "bg-gray-200"}`}
        >
          <ArrowUpIcon className="h-5 w-5" />
          <span>YES</span>
        </button>
        <button
          onClick={() => setIsYes(false)}
          className={`flex items-center space-x-2 p-2 rounded ${!isYes ? "bg-red-500 text-white" : "bg-gray-200"}`}
        >
          <ArrowDownIcon className="h-5 w-5" />
          <span>NO</span>
        </button>
      </div>
      <input
        type="number"
        placeholder="Bet Amount (Shares)"
        value={betAmount}
        onChange={(e) => setBetAmount(e.target.value)}
        className="w-full p-2 border rounded mb-2"
      />
      <button
        onClick={() => onPlaceBet(marketId, isYes, betAmount)}
        className="w-full bg-primary text-white p-2 rounded hover:bg-blue-700"
      >
        Place Bet
      </button>
    </div>
  );
}