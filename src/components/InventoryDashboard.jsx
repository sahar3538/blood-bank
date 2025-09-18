import React, { useEffect, useState } from "react";
import axios from "axios";

const API_BASE = "https://l803jq1hzg.execute-api.eu-north-1.amazonaws.com/dev";

function InventoryDashboard() {
  const [inventory, setInventory] = useState([]);

  useEffect(() => {
    axios.get(`${API_BASE}/inventory/all`)
      .then(res => setInventory(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="card">
      <h2>Inventory Dashboard</h2>
      <table>
        <thead>
          <tr>
            <th>Blood Type</th>
            <th>Units Available</th>
          </tr>
        </thead>
        <tbody>
          {inventory.map((item, index) => (
            <tr key={index}>
              <td>{item.bloodType}</td>
              <td>{item.units}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default InventoryDashboard;
