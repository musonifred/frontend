import React, { useState, useEffect } from "react";
import axios from "axios";
import { RoomType, RatePlan, SearchParams, CurrencyCode } from "./types/booking";
import { Navbar } from "./components/Navbar";
import { HeroSearch } from "./components/HeroSearch";
import { RoomCard } from "./components/RoomCard";
import { BookingDrawer } from "./components/BookingDrawer";
import { Footer } from "./components/Footer";

const API_BASE = "http://localhost:8000/api";

const CURRENCY_RATES: Record<CurrencyCode, number> = {
  USD: 1,
  RWF: 1380,
  EUR: 0.92,
};

export default function App() {
  const [params, setParams] = useState<SearchParams>(() => {
    const url = new URLSearchParams(window.location.search);
    const curr = url.get("currency") as CurrencyCode;
    return {
      arrive: url.get("arrive") || "2026-11-28",
      depart: url.get("depart") || "2026-11-29",
      adult: Number(url.get("adult")) || 2,
      child: Number(url.get("child")) || 0,
      rooms: Number(url.get("rooms")) || 1,
      currency: CURRENCY_RATES[curr] ? curr : "RWF",
    };
  });

  const [rooms, setRooms] = useState<RoomType[]>([]);
  const [loading, setLoading] = useState(false);
  const [selection, setSelection] = useState<{
    room: RoomType;
    plan: RatePlan;
    totalUsd: number;
  } | null>(null);
  const [confirmationCode, setConfirmationCode] = useState<string | null>(null);

  const nights = Math.max(
    1,
    Math.round(
      (new Date(params.depart).getTime() - new Date(params.arrive).getTime()) /
        (1000 * 60 * 60 * 24)
    )
  );

  const fetchAvailability = async () => {
    setLoading(true);
    try {
      const query = new URLSearchParams({
        arrive: params.arrive,
        depart: params.depart,
        adult: String(params.adult),
        child: String(params.child),
        rooms: String(params.rooms),
        currency: params.currency,
        hotel: "hilltophotel",
      });
      window.history.replaceState({}, "", `?${query.toString()}`);
      const res = await axios.get<RoomType[]>(`${API_BASE}/availability/?${query}`);
      setRooms(res.data);
    } catch (err) {
      console.error("Error fetching Hilltop Hotel rooms:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAvailability();
  }, []);

  const formatPrice = (usdAmount: number) => {
    const converted = usdAmount * CURRENCY_RATES[params.currency];
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: params.currency,
      maximumFractionDigits: params.currency === "RWF" ? 0 : 2,
    }).format(converted);
  };

  const handleConfirmBooking = async (guestData: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    specialRequests: string;
  }) => {
    if (!selection) return;
    const res = await axios.post(`${API_BASE}/bookings/`, {
      room_type: selection.room.id,
      rate_plan: selection.plan.id,
      guest_first_name: guestData.firstName,
      guest_last_name: guestData.lastName,
      guest_email: guestData.email,
      guest_phone: guestData.phone,
      special_requests: guestData.specialRequests,
      check_in: params.arrive,
      check_out: params.depart,
      adults: params.adult,
      children: params.child,
      rooms_count: params.rooms,
      currency: params.currency,
      total_amount: (selection.totalUsd * CURRENCY_RATES[params.currency]).toFixed(2),
    });
    setConfirmationCode(res.data.confirmation_code);
    setSelection(null);
    fetchAvailability();
  };

  return (
    <div>
      <Navbar
        currency={params.currency}
        onCurrencyChange={(currency) => setParams({ ...params, currency })}
      />

      <HeroSearch params={params} onChange={setParams} onSearch={fetchAvailability} />

      <main className="container">
        {confirmationCode && (
          <div
            style={{
              background: "#ecfdf5",
              border: "1px solid #10b981",
              color: "#065f46",
              padding: "1rem 1.25rem",
              borderRadius: "10px",
              marginBottom: "1.5rem",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <strong>Booking Confirmed at Hilltop Hotel!</strong> Your reference code is{" "}
              <code style={{ fontWeight: 700, fontSize: "1rem" }}>{confirmationCode}</code>.
            </div>
            <button
              onClick={() => setConfirmationCode(null)}
              style={{ background: "none", border: "none", fontWeight: 700, cursor: "pointer" }}
            >
              ✕
            </button>
          </div>
        )}

        <div className="results-header">
          <h2 className="brand-serif" style={{ margin: 0 }}>
            Select Your Room ({nights} {nights === 1 ? "Night" : "Nights"})
          </h2>
          <span style={{ fontSize: "0.88rem", color: "#59636e" }}>
            Showing rates in <strong>{params.currency}</strong> for {params.adult} Adult(s), {params.child} Child(ren)
          </span>
        </div>

        {loading ? (
          <p style={{ padding: "2rem 0", color: "#59636e" }}>
            Loading live room availability at Hilltop Hotel...
          </p>
        ) : rooms.length === 0 ? (
          <div style={{ background: "#fff", padding: "2rem", borderRadius: "12px", border: "1px solid #e2e0d8" }}>
            No rooms available for the selected occupancy or dates. Try adjusting guest counts or running{" "}
            <code>python manage.py seed_hilltop</code>.
          </div>
        ) : (
          rooms.map((room) => (
            <RoomCard
              key={room.id}
              room={room}
              nights={nights}
              roomsCount={params.rooms}
              formatPrice={formatPrice}
              onSelectPlan={(r, plan, totalUsd) => setSelection({ room: r, plan, totalUsd })}
            />
          ))
        )}
      </main>

      {selection && (
        <BookingDrawer
          room={selection.room}
          plan={selection.plan}
          totalUsd={selection.totalUsd}
          params={params}
          nights={nights}
          formatPrice={formatPrice}
          onClose={() => setSelection(null)}
          onSubmit={handleConfirmBooking}
        />
      )}

      <Footer />
    </div>
  );
}