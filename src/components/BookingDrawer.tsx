import React, { useState } from "react";
import { X } from "lucide-react";
import { RoomType, RatePlan, SearchParams } from "../types/booking";

interface BookingDrawerProps {
  room: RoomType;
  plan: RatePlan;
  totalUsd: number;
  params: SearchParams;
  nights: number;
  formatPrice: (usd: number) => string;
  onClose: () => void;
  onSubmit: (guestData: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    specialRequests: string;
  }) => Promise<void>;
}

export const BookingDrawer: React.FC<BookingDrawerProps> = ({
  room,
  plan,
  totalUsd,
  params,
  nights,
  formatPrice,
  onClose,
  onSubmit,
}) => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [specialRequests, setSpecialRequests] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleForm = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await onSubmit({ firstName, lastName, email, phone, specialRequests });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <aside className="checkout-drawer" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.25rem" }}>
          <h2 className="brand-serif" style={{ margin: 0 }}>Complete Reservation</h2>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer" }}>
            <X size={22} />
          </button>
        </div>

        <div style={{ background: "#f5f4f0", padding: "1rem", borderRadius: "10px", marginBottom: "1.5rem" }}>
          <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "#c85a32" }}>HILLTOP HOTEL KIGALI</div>
          <div style={{ fontWeight: 700, fontSize: "1.05rem", margin: "0.2rem 0" }}>{room.name}</div>
          <div style={{ fontSize: "0.85rem", color: "#59636e" }}>{plan.title}</div>
          <hr style={{ border: "none", borderTop: "1px solid #e2e0d8", margin: "0.75rem 0" }} />
          <div style={{ fontSize: "0.85rem", display: "flex", justifyContent: "space-between" }}>
            <span>Stay Dates:</span>
            <strong>{params.arrive} → {params.depart} ({nights}N)</strong>
          </div>
          <div style={{ fontSize: "0.85rem", display: "flex", justifyContent: "space-between", marginTop: "0.35rem" }}>
            <span>Guests & Rooms:</span>
            <strong>{params.adult} Adults, {params.child} Child • {params.rooms} Room(s)</strong>
          </div>
          <div style={{ fontSize: "1.1rem", display: "flex", justifyContent: "space-between", marginTop: "0.75rem", paddingTop: "0.6rem", borderTop: "1px dashed #cbd5e1" }}>
            <span>Total Due:</span>
            <strong style={{ color: "#c85a32" }}>{formatPrice(totalUsd)}</strong>
          </div>
        </div>

        <form onSubmit={handleForm}>
          <label style={{ fontSize: "0.82rem", fontWeight: 600 }}>First Name *</label>
          <input required className="form-input" value={firstName} onChange={(e) => setFirstName(e.target.value)} />

          <label style={{ fontSize: "0.82rem", fontWeight: 600 }}>Last Name *</label>
          <input required className="form-input" value={lastName} onChange={(e) => setLastName(e.target.value)} />

          <label style={{ fontSize: "0.82rem", fontWeight: 600 }}>Email Address *</label>
          <input required type="email" className="form-input" value={email} onChange={(e) => setEmail(e.target.value)} />

          <label style={{ fontSize: "0.82rem", fontWeight: 600 }}>Phone Number *</label>
          <input required className="form-input" placeholder="+250 788 000 000" value={phone} onChange={(e) => setPhone(e.target.value)} />

          <label style={{ fontSize: "0.82rem", fontWeight: 600 }}>Special Requests (Optional)</label>
          <textarea
            className="form-input"
            rows={3}
            placeholder="Airport pickup time, high floor preference, dietary notes..."
            value={specialRequests}
            onChange={(e) => setSpecialRequests(e.target.value)}
          />

          <button
            type="submit"
            disabled={submitting}
            className="btn-search"
            style={{ width: "100%", marginTop: "0.5rem" }}
          >
            {submitting ? "CONFIRMING BOOKING..." : "CONFIRM HILLTOP RESERVATION"}
          </button>
        </form>
      </aside>
    </div>
  );
};