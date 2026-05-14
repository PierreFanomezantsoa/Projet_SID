import React, { useEffect, useState } from "react";
import { getVentesMois } from "../api/api";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

const monthNames = [
  "Jan", "Fév", "Mar", "Avr", "Mai", "Juin", "Juil", "Août", "Sep", "Oct", "Nov", "Déc",
];

const VentesMois = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getVentesMois()
      .then(setData)
      .finally(() => setLoading(false));
  }, []);

  const chartData = data.map((row) => ({
    periode: `${row.annee}-${monthNames[row.mois - 1]}`,
    total: row.total,
  }));

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-blue-300 mb-2">Ventes par mois</h1>
        <p className="text-slate-400 max-w-2xl">
          Analyse du chiffre d&apos;affaires mensuel pour comparer les performances saisonnières.
        </p>
      </div>

      {loading ? (
        <div className="text-center py-16">
          <div className="inline-block animate-spin rounded-full h-10 w-10 border-b-2 border-blue-400 mb-4"></div>
          <p className="text-slate-300">Chargement des ventes mensuelles...</p>
        </div>
      ) : (
        <div className="bg-slate-900/80 border border-slate-700 rounded-3xl p-6 shadow-xl">
          <h2 className="text-xl font-semibold text-white mb-4">Chiffre d&apos;affaires par mois</h2>
          <div className="h-96">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid stroke="#334155" strokeDasharray="3 3" />
                <XAxis dataKey="periode" stroke="#94a3b8" tick={{ fontSize: 12 }} />
                <YAxis stroke="#94a3b8" tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0f172a",
                    border: "1px solid #334155",
                    borderRadius: "10px",
                    color: "#f8fafc",
                  }}
                  formatter={(value) => `${value.toLocaleString()} €`}
                />
                <Bar dataKey="total" fill="#38bdf8" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
};

export default VentesMois;
