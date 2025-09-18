import React from "react";

export default function Home() {
  return (
  <div className="container-fluid mt-4">
    <div className="card shadow-lg p-4 text-center">
        <h1 className="mb-4">Welcome to Blood Bank Management System</h1>
        <img
        src="./images/bloodbanner1.png"
        alt="Blood Donation"
        className="img-fluid rounded mb-4"
        style={{ width: "100%", height: "auto", objectFit: "contain" }}
        />
        <p style={{ fontSize: "18px", lineHeight: "1.6" }}>
        Every blood donation is a gift of life. One unit of blood can save up to 
        three lives. Our Blood Bank Management System helps track availability, 
        manage requests, and ensure timely delivery to those in need.
        </p>
    </div>
    </div>

  );
}
