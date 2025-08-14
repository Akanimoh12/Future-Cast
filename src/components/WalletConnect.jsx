import { useState } from "react";
import { connect } from "starknet";

export default function WalletConnect({ onClose, onConnect }) {
  const [error, setError] = useState(null);

  const connectWallet = async () => {
    try {
      const wallet = await connect({ modalMode: "alwaysAsk" });
      await wallet.enable({ starknetVersion: "v5" });
      const address = wallet.account.address;
      localStorage.setItem("walletAddress", address);
      onConnect(address);
      onClose();
    } catch (err) {
      setError("Failed to connect wallet");
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white p-6 rounded-lg shadow-lg">
        <h2 className="text-xl font-semibold mb-4">Connect to StarkNet</h2>
        <button
          onClick={connectWallet}
          className="bg-primary text-white p-2 rounded hover:bg-blue-700 w-full"
        >
          Connect Argent X / Braavos
        </button>
        {error && <p className="mt-4 text-red-600">{error}</p>}
        <button onClick={onClose} className="mt-4 text-gray-600 underline">
          Close
        </button>
      </div>
    </div>
  );
}