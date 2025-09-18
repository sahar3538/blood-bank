import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import InventoryDashboard from "./components/InventoryDashboard";
import UpdateInventory from "./components/UpdateInventory";
import CreateRequest from "./components/CreateRequest";
import FulfillRequest from "./components/FulfillRequest";
import GetRequestById from "./components/GetRequestById";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="app">
        <nav className="navbar">
          <h1 className="logo">🩸 Blood Bank</h1>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/inventory">Inventory</Link></li>
            <li><Link to="/update">Update Inventory</Link></li>
            <li><Link to="/create">Create Request</Link></li>
            <li><Link to="/fulfill">Fulfill Request</Link></li>
            <li><Link to="/get">Get Request by ID</Link></li>
          </ul>
        </nav>

        <div className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/inventory" element={<InventoryDashboard />} />
            <Route path="/update" element={<UpdateInventory />} />
            <Route path="/create" element={<CreateRequest />} />
            <Route path="/fulfill" element={<FulfillRequest />} />
            <Route path="/get" element={<GetRequestById />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
