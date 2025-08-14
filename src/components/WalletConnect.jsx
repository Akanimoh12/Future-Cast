import { useState } from 'react'
import { useStarknet } from '../../contexts/Starknet'

export default function WalletConnect({ onClose, onConnect }) {
  const [error, setError] = useState(null)
  const { provider } = useStarknet()

  const connectWallet = async () => {
    try {
      if (!window.starknet) {
        throw new Error('Install Argent X or Braavos wallet')
      }
      
      await window.starknet.enable()
      const address = window.starknet.selectedAddress
      localStorage.setItem('walletAddress', address)
      onConnect(address)
      onClose()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white p-6 rounded-lg shadow-lg">
        <h2 className="text-xl font-semibold mb-4">Connect to StarkNet</h2>
        <button
          onClick={connectWallet}
          className="bg-primary text-white p-2 rounded hover:bg-blue-700 w-full"
        >
          Connect Wallet
        </button>
        {error && <p className="mt-4 text-red-600">{error}</p>}
        <button onClick={onClose} className="mt-4 text-gray-600 underline">
          Close
        </button>
      </div>
    </div>
  )
}




// import { useState } from "react";
// import { connect, disconnect } from "@starknet-react/core";  // Updated import

// export default function WalletConnect({ onClose, onConnect }) {
//   const [error, setError] = useState(null);
//   const { connect: connectStarknet } = useConnect();  // Using the connect hook

//   const connectWallet = async () => {
//     try {
//       // Connect using the new v5 syntax
//       await connectStarknet({ connector: new InjectedConnector() });
      
//       // Get address from connected wallet
//       const provider = new Provider({ sequencer: { network: constants.NetworkName.SN_SEPOLIA } });
//       const address = await provider.getAddress();
      
//       localStorage.setItem("walletAddress", address);
//       onConnect(address);
//       onClose();
//     } catch (err) {
//       console.error(err);
//       setError("Failed to connect wallet");
//     }
//   };

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
//       <div className="bg-white p-6 rounded-lg shadow-lg">
//         <h2 className="text-xl font-semibold mb-4">Connect to StarkNet</h2>
//         <button
//           onClick={connectWallet}
//           className="bg-primary text-white p-2 rounded hover:bg-blue-700 w-full"
//         >
//           Connect Argent X / Braavos
//         </button>
//         {error && <p className="mt-4 text-red-600">{error}</p>}
//         <button onClick={onClose} className="mt-4 text-gray-600 underline">
//           Close
//         </button>
//       </div>
//     </div>
//   );
// }


// import { useState } from "react";
// import { connect } from "starknet";

// export default function WalletConnect({ onClose, onConnect }) {
//   const [error, setError] = useState(null);

//   const connectWallet = async () => {
//     try {
//       const wallet = await connect({ modalMode: "alwaysAsk" });
//       await wallet.enable({ starknetVersion: "v5" });
//       const address = wallet.account.address;
//       localStorage.setItem("walletAddress", address);
//       onConnect(address);
//       onClose();
//     } catch (err) {
//       setError("Failed to connect wallet");
//     }
//   };

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
//       <div className="bg-white p-6 rounded-lg shadow-lg">
//         <h2 className="text-xl font-semibold mb-4">Connect to StarkNet</h2>
//         <button
//           onClick={connectWallet}
//           className="bg-primary text-white p-2 rounded hover:bg-blue-700 w-full"
//         >
//           Connect Argent X / Braavos
//         </button>
//         {error && <p className="mt-4 text-red-600">{error}</p>}
//         <button onClick={onClose} className="mt-4 text-gray-600 underline">
//           Close
//         </button>
//       </div>
//     </div>
//   );
// }