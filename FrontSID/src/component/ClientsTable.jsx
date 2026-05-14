import React, { useEffect, useState } from "react";
import { getClients } from "../api/api";

const ClientsTable = () => {
  const [clients, setClients] = useState([]);

  useEffect(() => {
    getClients().then(setClients);
  }, []);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-blue-300">Analyse Clients</h2>

      <div className="overflow-x-auto">
        <table className="w-full table-auto border-collapse">
          <thead>
            <tr className="bg-slate-700">
              <th className="px-4 py-3 text-left text-sm font-semibold text-blue-200">ID</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-blue-200">Nom</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-blue-200">Achats</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-blue-200">Quantité</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-blue-200">Total (€)</th>
            </tr>
          </thead>

          <tbody>
            {clients.map((c, index) => (
              <tr key={c.id_client} className={index % 2 === 0 ? 'bg-slate-900' : 'bg-slate-800'}>
                <td className="px-4 py-3 text-sm text-gray-300">{c.id_client}</td>
                <td className="px-4 py-3 text-sm text-gray-300">{c.nom}</td>
                <td className="px-4 py-3 text-sm text-gray-300">{c.nb_achats}</td>
                <td className="px-4 py-3 text-sm text-gray-300">{c.quantite}</td>
                <td className="px-4 py-3 text-sm text-gray-300">{c.total_depense}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ClientsTable;