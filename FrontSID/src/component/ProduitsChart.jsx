import React, { useEffect, useState } from "react";
import { getProduits } from "../api/api";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
  ResponsiveContainer,
} from "recharts";

// Palette de couleurs optimisée pour l'ergonomie et la visibilité
const COLORS = [
  "#2563eb", // Bleu professionnel (meilleur contraste)
  "#dc2626", // Rouge accessible
  "#059669", // Vert émeraude (bon contraste)
  "#d97706", // Orange ambre (visible)
  "#7c3aed", // Violet professionnel
  "#c2410c", // Orange rouge (distinct)
  "#0891b2", // Cyan (bon contraste)
  "#be185d", // Rose magenta (accessible)
];

// Composant Card réutilisable avec couleurs améliorées
const Card = ({ title, children }) => (
  <div className="bg-slate-900/80 border border-slate-600 rounded-2xl p-6 shadow-xl hover:shadow-2xl hover:border-slate-500 transition-all duration-300 backdrop-blur-sm">
    <h3 className="text-base font-semibold text-slate-100 mb-4 uppercase tracking-wide border-b border-slate-700 pb-2">
      {title}
    </h3>
    {children}
  </div>
);

const ProduitsChart = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProduits()
      .then((res) => setData(res))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div>
        <h2 className="text-3xl font-bold text-white mb-2">Top Produits</h2>
        <p className="text-slate-300 text-sm font-medium">
          Analyse des ventes et répartition des produits
        </p>
      </div>

      {/* STATES */}
      {loading ? (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mb-4"></div>
          <p className="text-slate-300 font-medium">Chargement des données...</p>
        </div>
      ) : data.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">📊</div>
          <p className="text-slate-300 font-medium">Aucune donnée disponible</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* BAR CHART */}
          <Card title="Quantité vendue par produit">
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                  <XAxis dataKey="produit" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1e293b",
                      border: "2px solid #475569",
                      borderRadius: "12px",
                      color: "#f8fafc",
                      fontWeight: "600",
                      boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
                      fontSize: "14px",
                    }}
                    labelStyle={{ color: "#60a5fa" }}
                  />
                  <Bar
                    dataKey="quantite"
                    fill="#2563eb"
                    radius={[6, 6, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* PIE CHART */}
          <Card title="Répartition des produits">
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data}
                    dataKey="quantite"
                    nameKey="produit"
                    outerRadius={110}
                    label={false} // 🔥 évite surcharge visuelle
                  >
                    {data.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>

                  {/* TOOLTIP CLEAN */}
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1e293b",
                      border: "2px solid #475569",
                      borderRadius: "12px",
                      color: "#f8fafc",
                      fontWeight: "600",
                      boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
                      fontSize: "14px",
                    }}
                    labelStyle={{ color: "#60a5fa" }}
                  />

                  {/* LEGEND FIXÉE (PROPRE + NON CONFONDUE) */}
                  <Legend
                    layout="vertical"
                    verticalAlign="middle"
                    align="right"
                    iconType="circle"
                    wrapperStyle={{
                      color: "#e2e8f0",
                      fontSize: "13px",
                      fontWeight: "500",
                      paddingLeft: "20px",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default ProduitsChart;