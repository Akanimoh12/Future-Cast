import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import LandingPage from "./pages/LandingPage";
import Dashboard from "./pages/Dashboard";

export default function App() {
  const [address, setAddress] = useState(localStorage.getItem("walletAddress") || "");
  const [strkBalance, setStrkBalance] = useState(0);

  return (
    <Router>
      <Header address={address} strkBalance={strkBalance} />
      <div className="bg-black">Hello</div>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route
          path="/dashboard"
          element={<Dashboard address={address} setAddress={setAddress} setStrkBalance={setStrkBalance} />}
        />
      </Routes>
    </Router>
  );
}