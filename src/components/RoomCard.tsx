import React from "react";
import { Maximize2, Bed, Eye, Check, ShieldCheck } from "lucide-react";
import { RoomType, RatePlan } from "../types/booking";

interface RoomCardProps {
  room: RoomType;
  nights: number;
  roomsCount: number;
  formatPrice: (usdAmount: number) => string;
  onSelectPlan: (room: RoomType, plan: RatePlan, totalUsd: number) => void;
}

export const RoomCard: React.FC<RoomCardProps> = ({
  room,
  nights,
  roomsCount,
  formatPrice,
  onSelectPlan,
}) => {
  return (
    <article className="room-card">
      <div className="room-card-top">
        <div className="room-image-wrap">
          <img src={room.image_url} alt={room.name} />
          <span className="scarcity-pill">
            {room.available_rooms} {room.available_rooms === 1 ? "room" : "rooms"} left
          </span>
        </div>

        <div className="room-details">
          <h3 className="brand-serif" style={{ margin: 0, fontSize: "1.4rem" }}>
            {room.name}
          </h3>
          {room.subtitle && (
            <div style={{ color: "#c85a32", fontWeight: 600, fontSize: "0.88rem", marginTop: "0.2rem" }}>
              {room.subtitle}
            </div>
          )}

          <div className="room-specs">
            <span style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
              <Maximize2 size={15} /> {room.size_sqm} m²
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
              <Bed size={15} /> {room.bed_type}
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
              <Eye size={15} /> {room.view_type}
            </span>
          </div>

          <p style={{ color: "#4b5563", fontSize: "0.92rem", lineHeight: 1.55, margin: "0 0 1rem" }}>
            {room.description}
          </p>

          <div className="amenity-chips">
            {room.amenities.map((item) => (
              <span key={item} className="chip">{item}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="rate-plans-section">
        {room.rate_plans.map((plan) => {
          const nightlyUsd = Number(room.base_price_usd) * Number(plan.price_multiplier);
          const totalUsd = nightlyUsd * nights * roomsCount;

          return (
            <div key={plan.id} className="rate-row">
              <div>
                <div>
                  <strong style={{ fontSize: "1rem" }}>{plan.title}</strong>
                  {plan.badge && <span className="rate-badge">{plan.badge}</span>}
                </div>

                <div className="rate-perks">
                  <span style={{ display: "flex", alignItems: "center", gap: "0.3rem" }}>
                    <Check size={15} />
                    {plan.includes_breakfast ? "Buffet Breakfast Included" : "Room Only"}
                  </span>
                  <span style={{ display: "flex", alignItems: "center", gap: "0.3rem", color: plan.free_cancellation ? "#1f7a53" : "#6b7280" }}>
                    <ShieldCheck size={15} />
                    {plan.free_cancellation ? "Free Cancellation up to 24h" : "Non-Refundable"}
                  </span>
                </div>
              </div>

              <div className="rate-price-box">
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: "1.25rem", fontWeight: 700 }}>
                    {formatPrice(totalUsd)}
                  </div>
                  <div style={{ fontSize: "0.78rem", color: "#6b7280" }}>
                    {formatPrice(nightlyUsd)} / night • Taxes included
                  </div>
                </div>

                <button
                  className="btn-select"
                  onClick={() => onSelectPlan(room, plan, totalUsd)}
                >
                  SELECT ROOM
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </article>
  );
};