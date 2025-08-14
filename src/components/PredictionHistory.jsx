import { CheckCircleIcon, XCircleIcon } from "@heroicons/react/24/solid";

export default function PredictionHistory({ predictions }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow">
      <h3 className="text-lg font-semibold mb-4">Prediction History</h3>
      <div className="space-y-2">
        {predictions.length === 0 ? (
          <p className="text-gray-600">No predictions yet.</p>
        ) : (
          predictions.map((prediction, index) => (
            <div key={index} className="flex items-center justify-between border-b py-2">
              <div>
                <p className="font-medium">
                  {prediction.isYes ? "YES" : "NO"} ({prediction.shares} shares)
                </p>
                <p className="text-sm text-gray-600">
                  {new Date(prediction.timestamp * 1000).toLocaleString()}
                </p>
              </div>
              <div>
                {prediction.resolved ? (
                  prediction.wasCorrect ? (
                    <CheckCircleIcon className="h-6 w-6 text-green-500" />
                  ) : (
                    <XCircleIcon className="h-6 w-6 text-red-500" />
                  )
                ) : (
                  <span className="text-gray-600">Pending</span>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}