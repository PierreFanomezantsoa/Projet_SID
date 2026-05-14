import React, { useEffect, useState } from "react";
import { getVentesJour } from "../api/api";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

const VentesJour = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getVentesJour()
      .then(setData)
      .finally(() => setLoading(false));
  }, []);

  const chartData = data.map((row) => ({
    date: row.date,
    total: row.total,
  }));

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-blue-300 mb-2">Ventes par jour</h1>
        <p className="text-slate-400 max-w-2xl">
          Évolution quotidienne du chiffre d&apos;affaires pour suivre les tendances de vente.
        </p>
      </div>

      {loading ? (
        <div className="text-center py-16">
          <div className="inline-block animate-spin rounded-full h-10 w-10 border-b-2 border-blue-400 mb-4"></div>
          <p className="text-slate-300">Chargement des ventes journalières...</p>
        </div>
      ) : (
        <div className="bg-slate-900/80 border border-slate-700 rounded-3xl p-6 shadow-xl">
          <h2 className="text-xl font-semibold text-white mb-4">Tendance journalière</h2>
          <div className="h-96">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid stroke="#334155" strokeDasharray="3 3" />
                <XAxis dataKey="date" stroke="#94a3b8" tick={{ fontSize: 12 }} />
                <YAxis stroke="#94a3b8" tickFormatter={(value) => `${value / 1000}k`} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0f172a",
                    border: "1px solid #334155",
                    borderRadius: "10px",
                    color: "#f8fafc",
                  }}
                  formatter={(value) => `${value.toLocaleString()} €`}
                />
                <Line
                  type="monotone"
                  dataKey="total"
                  stroke="#38bdf8"
                  strokeWidth={3}
                  dot={{ r: 3, fill: "#60a5fa" }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
};

export default VentesJour;
