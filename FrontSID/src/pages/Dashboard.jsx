import React from "react";
import KPI from "../component/KPI";

const Dashboard = () => {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-blue-300">Dashboard</h1>
      <KPI />
    </div>
  );
};

export default Dashboard;