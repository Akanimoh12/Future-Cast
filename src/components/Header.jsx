import { useState } from "react";
import { WalletIcon } from "@heroicons/react/24/outline";
import WalletConnect from "./WalletConnect";

export default function Header({ address, strkBalance }) {
  const [isWalletOpen, setIsWalletOpen] = useState(false);

  return (
    <header className="bg-primary text-white p-4 shadow">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold">Predict Tomorrow</h1>
        <div className="flex items-center space-x-4">
          {address ? (
            <div className="flex items-center space-x-2">
              <span className="text-sm">{address.slice(0, 6)}...{address.slice(-4)}</span>
              <span className="text-sm">({(strkBalance / 1e18).toFixed(2)} STRK)</span>
            </div>
          ) : (
            <button
              onClick={() => setIsWalletOpen(true)}
              className="flex items-center space-x-2 p-2 rounded hover:bg-blue-700"
            >
              <WalletIcon className="h-6 w-6" />
              <span>Connect Wallet</span>
            </button>
          )}
        </div>
      </div>
      {isWalletOpen && <WalletConnect onClose={() => setIsWalletOpen(false)} />}
    </header>
  );
}