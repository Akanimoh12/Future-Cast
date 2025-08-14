import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from "recharts";

export default function WinLossChart({ wins, losses }) {
  const data = [
    { name: "Wins", value: wins, fill: "#22c55e" },
    { name: "Losses", value: losses, fill: "#ef4444" },
  ];

  return (
    <div className="bg-white p-4 rounded-lg shadow">
      <h3 className="text-lg font-semibold mb-4">Win/Loss Statistics</h3>
      <BarChart width={300} height={200} data={data}>
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="value" />
      </BarChart>
    </div>
  );
}