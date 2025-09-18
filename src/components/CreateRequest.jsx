import React, { useState } from "react";
import axios from "axios";

const API_BASE = "https://l803jq1hzg.execute-api.eu-north-1.amazonaws.com/dev";

function CreateRequest() {
  const [bloodType, setBloodType] = useState("");
  const [units, setUnits] = useState(1);
  const [hospital, setHospital] = useState("");
  const [requestId, setRequestId] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${API_BASE}/request/create`, {
        bloodType,
        units,
        hospital
      });
      setRequestId(res.data.requestId);
      alert("Request created with ID: " + res.data.requestId);
    } catch (err) {
      console.error(err);
      alert("Error creating request");
    }
  };

  return (
    <div className="card">
      <h2>Create Blood Request</h2>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Blood Type"
          value={bloodType}
          onChange={(e) => setBloodType(e.target.value)}
        />
        <input
          type="number"
          placeholder="Units"
          value={units}
          onChange={(e) => setUnits(e.target.value)}
        />
        <input
          placeholder="Hospital"
          value={hospital}
          onChange={(e) => setHospital(e.target.value)}
        />
        <button type="submit">Create Request</button>
      </form>
      {requestId && <p>Request ID: {requestId}</p>}
    </div>
  );
}

export default CreateRequest;
