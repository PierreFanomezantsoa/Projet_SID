import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./component/Sidebar";
import Dashboard from "./pages/Dashboard";
import Clients from "./pages/Clients";
import Produits from "./pages/Produits";
import Geographie from "./pages/Geographie";
import VentesJour from "./pages/VentesJour";
import VentesMois from "./pages/VentesMois";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white flex">
        <Sidebar />
        <div className="flex-1 ml-64">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/clients" element={<Clients />} />
            <Route path="/produits" element={<Produits />} />
            <Route path="/geographie" element={<Geographie />} />
            <Route path="/ventes/jour" element={<VentesJour />} />
            <Route path="/ventes/mois" element={<VentesMois />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;