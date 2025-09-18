import React, { useEffect, useState } from "react";
import axios from "axios";

const API_BASE = "https://l803jq1hzg.execute-api.eu-north-1.amazonaws.com/dev";

function FulfillRequests() {
  const [requests, setRequests] = useState([]);
  const [loadingId, setLoadingId] = useState(null);

  const fetchRequests = async () => {
    try {
      const res = await axios.get(`${API_BASE}/request/all`);
      const data = typeof res.data === "string" ? JSON.parse(res.data) : res.data;
      setRequests(data || []);
    } catch (err) {
      console.error("Error fetching requests:", err);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const handleFulfill = async (requestId) => {
    setLoadingId(requestId);
    try {
      await axios.post(`${API_BASE}/request/fulfill`, { requestId });
      // Refresh requests to get persisted status
      fetchRequests();
    } catch (err) {
      console.error("Error fulfilling request:", err);
      alert("Failed to fulfill request");
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <div className="card" style={{ padding: "20px" }}>
      <h2>Pending Blood Requests</h2>
      <table border="1" cellPadding="8" cellSpacing="0">
        <thead>
          <tr>
            <th>Request ID</th>
            <th>Blood Type</th>
            <th>Units</th>
            <th>Hospital</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {requests.length === 0 ? (
            <tr>
              <td colSpan="6" style={{ textAlign: "center" }}>No requests found</td>
            </tr>
          ) : (
            requests.map((req) => (
              <tr key={req.requestId}>
                <td>{req.requestId}</td>
                <td>{req.bloodType}</td>
                <td>{req.units}</td>
                <td>{req.hospital}</td>
                <td>{req.status}</td>
                <td>
                  {req.status === "Pending" ? (
                    <button
                      onClick={() => handleFulfill(req.requestId)}
                      disabled={loadingId === req.requestId}
                    >
                      {loadingId === req.requestId ? "Processing..." : "Fulfill"}
                    </button>
                  ) : (
                    "✅ Fulfilled"
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default FulfillRequests;
