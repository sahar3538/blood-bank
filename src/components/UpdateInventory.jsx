import React, { useState } from "react";
import axios from "axios";

const API_BASE = "https://l803jq1hzg.execute-api.eu-north-1.amazonaws.com/dev";

function UpdateInventory() {
  const [bloodType, setBloodType] = useState("");
  const [units, setUnits] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_BASE}/inventory/update`, {
        bloodType,
        units: parseInt(units),
      });
      alert("Inventory updated successfully!");
      setBloodType("");
      setUnits("");
    } catch (error) {
      console.error(error);
      alert("Failed to update inventory");
    }
  };

  return (
    <div className="card">
      <h2>Update Inventory</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Blood Type (e.g., A+)"
          value={bloodType}
          onChange={(e) => setBloodType(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Units"
          value={units}
          onChange={(e) => setUnits(e.target.value)}
          required
        />
        <button type="submit">Update</button>
      </form>
    </div>
  );
}

export default UpdateInventory;
