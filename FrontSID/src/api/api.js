import axios from "axios";

const API_BASE = "http://127.0.0.1:5000/api";

// 🟢 KPI global
export const getKpi = async () => {
  const res = await axios.get(`${API_BASE}/kpi`);
  return res.data;
};

// 🟢 ventes par client
export const getVentes = async () => {
  const res = await axios.get(`${API_BASE}/ventes`);
  return res.data;
};

// 🟢 analyse clients
export const getClients = async () => {
  const res = await axios.get(`${API_BASE}/clients`);
  return res.data;
};

// 🟢 produits
export const getProduits = async () => {
  const res = await axios.get(`${API_BASE}/produits`);
  return res.data;
};

// 🟢 géographie par pays
export const getGeographie = async () => {
  const res = await axios.get(`${API_BASE}/pays`);
  return res.data;
};

// 🟢 ventes par jour
export const getVentesJour = async () => {
  const res = await axios.get(`${API_BASE}/ventes/jour`);
  return res.data;
};

// 🟢 ventes par mois
export const getVentesMois = async () => {
  const res = await axios.get(`${API_BASE}/ventes/mois`);
  return res.data;
};