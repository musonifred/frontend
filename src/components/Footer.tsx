import React from "react";

export const Footer: React.FC = () => (
  <footer className="footer">
    <div className="brand-serif" style={{ color: "#fff", fontSize: "1.15rem", marginBottom: "0.4rem" }}>
      HILLTOP HOTEL
    </div>
    <div>KN 14 Ave, Kigali, Rwanda • reservations@hilltophotel.rw • +250 788 123 456</div>
    <div style={{ marginTop: "0.75rem", fontSize: "0.78rem" }}>
      © {new Date().getFullYear()} Hilltop Hotel Hospitality Group. All rights reserved.
    </div>
  </footer>
);