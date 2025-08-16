import { useState, useEffect } from "react";
import { Provider, Contract } from "starknet";
import axios from "axios";
import MarketCard from "../components/MarketCard";
import KarmaScoreCard from "../components/KarmaScoreCard";
import EconomicChart from "../components/EconomicChart";
import PredictionHistory from "../components/PredictionHistory";
import WinLossChart from "../components/WinLossChart";
import predictionMarketAbi from "../../src/abis/predictionMarketAbi.json";
import erc20Abi from "../../src/abis/erc20Abi.json";
import karmaAbi from "../../src/abis/karmaAbi.json";


const provider = new Provider({ sequencer: { network: "sepolia" } });
const strkContract = new Contract(erc20Abi, import.meta.env.VITE_STRK_TOKEN_ADDRESS, provider);
// const strkContract = new Contract(erc20Abi, process.env.REACT_APP_STRK_TOKEN_ADDRESS, provider);

export default function Dashboard({ address, setAddress, setStrkBalance }) {
  const [karmaData, setKarmaData] = useState(null);
  const [marketData, setMarketData] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (address) fetchData();
  }, [address]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const karmaResponse = await axios.get(`http://localhost:3000/address/${address}/karma`);
      setKarmaData(karmaResponse.data);

      const marketResponse = await axios.get("http://localhost:3000/market/sp500_daily");
      setMarketData(marketResponse.data);

      const balance = await strkContract.balanceOf(address);
      setStrkBalance(balance.toString());
    } catch (error) {
      console.error("Error fetching data:", error);
    }
    setLoading(false);
  };

  const placeBet = async (marketId, isYes, shares) => {
    const marketContract = new Contract(predictionMarketAbi, process.env.REACT_APP_MARKET_CONTRACT_ADDRESS, provider);
    try {
      await marketContract.place_bet(marketId, isYes ? 1 : 0, shares);
      fetchData();
    } catch (error) {
      console.error("Error placing bet:", error);
    }
  };

  return (
    <div className="min-h-screen bg-secondary p-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl font-bold mb-6">Dashboard</h2>
        {loading ? (
          <p>Loading...</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <MarketCard marketId="sp500_daily" economicData={marketData?.economicData} onPlaceBet={placeBet} />
            <KarmaScoreCard karmaData={karmaData} />
            {marketData?.economicData.history && (
              <EconomicChart data={marketData.economicData.history} />
            )}
            {karmaData?.predictions && (
              <PredictionHistory predictions={karmaData.predictions} />
            )}
            {karmaData && (
              <WinLossChart wins={karmaData.wins} losses={karmaData.losses} />
            )}
          </div>
        )}
      </div>
    </div>
  );
}