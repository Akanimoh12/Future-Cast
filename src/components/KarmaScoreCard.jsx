import { StarIcon } from "@heroicons/react/24/solid";

export default function KarmaScoreCard({ karmaData }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow">
      <h3 className="text-lg font-semibold flex items-center">
        <StarIcon className="h-5 w-5 text-yellow-400 mr-2" />
        Your Karma Score
      </h3>
      <p className="text-2xl font-bold">{karmaData?.karmaScore || 0}</p>
      <p className="text-gray-600">Prediction Accuracy: {karmaData?.accuracy || 0}%</p>
      <p className="text-gray-600">PnL: {karmaData?.pnl || 0} USDC</p>
    </div>
  );
}