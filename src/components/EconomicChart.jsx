import { LineChart, Line, XAxis, YAxis, Tooltip, Legend } from "recharts";

export default function EconomicChart({ data }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow">
      <h3 className="text-lg font-semibold">S&P 500 Trend</h3>
      <LineChart width={600} height={300} data={data}>
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line type="monotone" dataKey="close" stroke="#1d4ed8" />
      </LineChart>
    </div>
  );
}