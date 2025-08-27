import React from "react";
import "./ServiceCard.css";   // 👈 same folder me hai

function ServiceCard({ title, description }) {
  return (
    <div className="service-card">
      <h2 className="service-title">{title}</h2>
      <p className="service-desc">{description}</p>
    </div>
  );
}

export default ServiceCard;
