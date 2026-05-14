import React, { useEffect, useState } from "react";
import { getGeographie } from "../api/api";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
  LineChart,
  Line,
} from "recharts";

const Geographie = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getGeographie()
      .then(setData)
      .finally(() => setLoading(false));
  }, []);

  const chartData = data.map((row) => ({
    pays: row.pays,
    ca_total: row.ca_total,
    nb_ventes: row.nb_ventes,
    panier_moyen: row.panier_moyen,
    volume_total: row.volume_total,
  }));

  const totalCa = data.reduce((sum, row) => sum + row.ca_total, 0);
  const totalVentes = data.reduce((sum, row) => sum + row.nb_ventes, 0);
  const totalVolume = data.reduce((sum, row) => sum + row.volume_total, 0);

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-blue-300 mb-2">Géographie - Analyse par Pays</h1>
        <p className="text-slate-400 max-w-2xl">
          Performance détaillée de chaque marché international avec chiffre d&apos;affaires, volume de ventes et panier moyen.
        </p>
      </div>

      {loading ? (
        <div className="text-center py-16">
          <div className="inline-block animate-spin rounded-full h-10 w-10 border-b-2 border-blue-400 mb-4"></div>
          <p className="text-slate-300">Chargement des données par pays...</p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* KPI SUMMARY */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-5 rounded-2xl shadow-lg border border-blue-500/30 hover:shadow-xl transition-all">
              <p className="text-sm uppercase tracking-wide text-blue-100">Pays couverts</p>
              <p className="text-3xl font-bold text-white mt-2">{data.length}</p>
            </div>
            <div className="bg-gradient-to-br from-emerald-600 to-emerald-700 p-5 rounded-2xl shadow-lg border border-emerald-500/30 hover:shadow-xl transition-all">
              <p className="text-sm uppercase tracking-wide text-emerald-100">CA total</p>
              <p className="text-3xl font-bold text-white mt-2">{(totalCa / 1000).toFixed(1)}k €</p>
            </div>
            <div className="bg-gradient-to-br from-purple-600 to-purple-700 p-5 rounded-2xl shadow-lg border border-purple-500/30 hover:shadow-xl transition-all">
              <p className="text-sm uppercase tracking-wide text-purple-100">Nombre ventes</p>
              <p className="text-3xl font-bold text-white mt-2">{totalVentes.toLocaleString()}</p>
            </div>
            <div className="bg-gradient-to-br from-orange-600 to-orange-700 p-5 rounded-2xl shadow-lg border border-orange-500/30 hover:shadow-xl transition-all">
              <p className="text-sm uppercase tracking-wide text-orange-100">Volume total</p>
              <p className="text-3xl font-bold text-white mt-2">{totalVolume.toLocaleString()} units</p>
            </div>
          </div>

          {/* CHARTS */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-slate-900/80 border border-slate-700 rounded-2xl p-6 shadow-xl">
              <h3 className="text-lg font-semibold text-white mb-4">CA par pays</h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 30, left: 80, bottom: 5 }}>
                    <CartesianGrid stroke="#334155" vertical={false} />
                    <XAxis type="number" stroke="#94a3b8" />
                    <YAxis type="category" dataKey="pays" stroke="#94a3b8" width={75} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1e293b",
                        border: "2px solid #475569",
                        borderRadius: "10px",
                        color: "#f8fafc",
                      }}
                      formatter={(value) => `${value.toLocaleString()} €`}
                    />
                    <Bar dataKey="ca_total" fill="#38bdf8" radius={[0, 10, 10, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-slate-900/80 border border-slate-700 rounded-2xl p-6 shadow-xl">
              <h3 className="text-lg font-semibold text-white mb-4">Panier moyen vs Volume</h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 5 }}>
                    <CartesianGrid stroke="#334155" />
                    <XAxis dataKey="pays" stroke="#94a3b8" angle={-45} textAnchor="end" height={80} />
                    <YAxis stroke="#94a3b8" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1e293b",
                        border: "2px solid #475569",
                        borderRadius: "10px",
                        color: "#f8fafc",
                      }}
                    />
                    <Legend />
                    <Line type="monotone" dataKey="panier_moyen" stroke="#a78bfa" strokeWidth={2} />
                    <Line type="monotone" dataKey="volume_total" stroke="#38bdf8" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* DETAILED TABLE */}
          <div className="bg-slate-900/80 border border-slate-700 rounded-2xl p-6 shadow-xl overflow-x-auto">
            <h3 className="text-lg font-semibold text-white mb-4">Détail par pays</h3>
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-600 text-slate-300">
                  <th className="py-3 px-4 font-semibold">Pays</th>
                  <th className="py-3 px-4 font-semibold text-right">CA Total</th>
                  <th className="py-3 px-4 font-semibold text-right">Nombre Ventes</th>
                  <th className="py-3 px-4 font-semibold text-right">Panier Moyen</th>
                  <th className="py-3 px-4 font-semibold text-right">Volume</th>
                </tr>
              </thead>
              <tbody>
                {data.map((row, index) => (
                  <tr key={`${row.pays}-${index}`} className={index % 2 === 0 ? "bg-slate-900/50 border-b border-slate-700" : "border-b border-slate-700"}>
                    <td className="py-3 px-4 text-white font-medium">{row.pays}</td>
                    <td className="py-3 px-4 text-slate-200 text-right">{row.ca_total.toLocaleString()} €</td>
                    <td className="py-3 px-4 text-slate-200 text-right">{row.nb_ventes}</td>
                    <td className="py-3 px-4 text-slate-200 text-right">{row.panier_moyen.toLocaleString()} €</td>
                    <td className="py-3 px-4 text-slate-200 text-right">{row.volume_total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default Geographie;
