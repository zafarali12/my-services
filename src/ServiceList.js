import React from "react";
import ServiceCard from "./ServiceCard";   // 👈 same folder me hai

function ServiceList() {
  return (
    <div className="service-list">
      <ServiceCard
        title="🌐 Web Design"
        description="We create modern, responsive, and beautiful websites."
      />
      <ServiceCard
        title="📱 Mobile Apps"
        description="We build smooth and user-friendly mobile applications."
      />
      <ServiceCard
        title="☁️ Cloud Solutions"
        description="Scalable and secure cloud solutions for your business."
      />
      <ServiceCard
        title="⚡ Digital Marketing"
        description="Boost your online presence with our marketing strategies."
      />
    </div>
  );
}

export default ServiceList;
