import React from "react";
import { CurrencyCode } from "../types/booking";

interface NavbarProps {
  currency: CurrencyCode;
  onCurrencyChange: (currency: CurrencyCode) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currency, onCurrencyChange }) => {
  return (
    <header className="navbar">
      <div className="brand-lockup">
        <div className="brand-emblem">H</div>
        <div>
          <div className="brand-serif" style={{ fontSize: "1.3rem", fontWeight: 700, letterSpacing: "0.06em" }}>
            HILLTOP HOTEL
          </div>
          <div style={{ fontSize: "0.75rem", color: "#cbd5e1" }}>
            Kigali • Direct Booking Portal
          </div>
        </div>
      </div>

      <div className="nav-controls">
        <span style={{ fontSize: "0.82rem", color: "#fbbf24", fontWeight: 600 }}>
          ★ Best Direct Rate Guaranteed
        </span>
        <select
          aria-label="Select Currency"
          className="currency-select"
          value={currency}
          onChange={(e) => onCurrencyChange(e.target.value as CurrencyCode)}
        >
          <option value="USD">USD ($)</option>
          <option value="RWF">RWF (FRw)</option>
          <option value="EUR">EUR (€)</option>
        </select>
      </div>
    </header>
  );
};