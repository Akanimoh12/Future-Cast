import { Link } from "react-router-dom";
import { ArrowRightIcon } from "@heroicons/react/24/outline";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center">
      <div className="text-center max-w-2xl">
        <h1 className="text-4xl font-bold mb-4">Predict Tomorrow’s Economy</h1>
        <p className="text-gray-400 mb-6">
          Bet on the future of the S&P 500 and earn rewards with your predictions. Powered by StarkNet for fast, secure transactions.
        </p>
        <Link
          to="/dashboard"
          className="inline-flex items-center bg-primary text-white p-3 rounded hover:bg-blue-700"
        >
          Get Started <ArrowRightIcon className="h-5 w-5 ml-2" />
        </Link>
      </div>
    </div>
  );
}