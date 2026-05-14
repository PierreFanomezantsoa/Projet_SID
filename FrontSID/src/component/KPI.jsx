import React, { useEffect, useState } from "react";
import { getKpi } from "../api/api";

const KPI = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    getKpi().then(setData);
  }, []);

  if (!data) return (
    <div className="text-center py-12">
      <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mb-4"></div>
      <p className="text-slate-300 font-medium">Chargement des KPIs...</p>
    </div>
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div className="bg-gradient-to-br from-emerald-600 to-emerald-700 p-6 rounded-xl shadow-xl border border-emerald-500/30 hover:shadow-2xl transition-all duration-300">
        <div className="flex items-center">
          <div className="bg-white/20 p-3 rounded-lg mr-4">
            <span className="text-2xl">💰</span>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-emerald-100 uppercase tracking-wide">Chiffre d'Affaires</h3>
            <p className="text-2xl font-bold text-white mt-1">{data.chiffre_affaires} €</p>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-6 rounded-xl shadow-xl border border-blue-500/30 hover:shadow-2xl transition-all duration-300">
        <div className="flex items-center">
          <div className="bg-white/20 p-3 rounded-lg mr-4">
            <span className="text-2xl">📦</span>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-blue-100 uppercase tracking-wide">Quantité Totale</h3>
            <p className="text-2xl font-bold text-white mt-1">{data.quantite_totale}</p>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-purple-600 to-purple-700 p-6 rounded-xl shadow-xl border border-purple-500/30 hover:shadow-2xl transition-all duration-300">
        <div className="flex items-center">
          <div className="bg-white/20 p-3 rounded-lg mr-4">
            <span className="text-2xl">👥</span>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-purple-100 uppercase tracking-wide">Nombre de Clients</h3>
            <p className="text-2xl font-bold text-white mt-1">{data.nb_clients}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KPI;