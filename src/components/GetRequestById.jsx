import React, { useState } from "react";
import axios from "axios";

const API_BASE = "https://l803jq1hzg.execute-api.eu-north-1.amazonaws.com/dev";

function GetRequestById() {
  const [requestId, setRequestId] = useState("");
  const [requestData, setRequestData] = useState(null);

  const handleFetch = async () => {
    try {
      const res = await axios.get(`${API_BASE}/request/${requestId}`);
      setRequestData(res.data);
    } catch (err) {
      console.error(err);
      setRequestData(null);
      alert("Error fetching request");
    }
  };

  return (
    <div className="card">
      <h2>Get Request By ID</h2>
      <input
        placeholder="Request ID"
        value={requestId}
        onChange={(e) => setRequestId(e.target.value)}
      />
      <button onClick={handleFetch}>Fetch Request</button>

      {requestData && (
        <div>
          <p><strong>Blood Type:</strong> {requestData.bloodType}</p>
          <p><strong>Units:</strong> {requestData.units}</p>
          <p><strong>Hospital:</strong> {requestData.hospital}</p>
          <p><strong>Status:</strong> {requestData.status}</p>
          <p><strong>Timestamp:</strong> {new Date(requestData.timestamp * 1000).toLocaleString()}</p>
        </div>
      )}
    </div>
  );
}

export default GetRequestById;
