import React from "react";
import { Calendar, Users, BedDouble } from "lucide-react";
import { SearchParams } from "../types/booking";

interface HeroSearchProps {
  params: SearchParams;
  onChange: (updated: SearchParams) => void;
  onSearch: () => void;
}

export const HeroSearch: React.FC<HeroSearchProps> = ({ params, onChange, onSearch }) => {
  return (
    <>
      <section className="hero-banner">
        <h1 className="brand-serif">Hilltop Hotel Kigali</h1>
        <p>
          Elevated hospitality above the city skyline. Book direct for flexible cancellation,
          complimentary welcome refreshments, and instant confirmation.
        </p>
      </section>

      <div className="search-widget-wrapper">
        <div className="search-widget">
          <div className="field-group">
            <label><Calendar size={14} /> Check-In</label>
            <input
              type="date"
              value={params.arrive}
              onChange={(e) => onChange({ ...params, arrive: e.target.value })}
            />
          </div>

          <div className="field-group">
            <label><Calendar size={14} /> Check-Out</label>
            <input
              type="date"
              value={params.depart}
              onChange={(e) => onChange({ ...params, depart: e.target.value })}
            />
          </div>

          <div className="field-group">
            <label><Users size={14} /> Adults</label>
            <input
              type="number"
              min={1}
              max={6}
              value={params.adult}
              onChange={(e) => onChange({ ...params, adult: Math.max(1, Number(e.target.value)) })}
            />
          </div>

          <div className="field-group">
            <label><Users size={14} /> Children</label>
            <input
              type="number"
              min={0}
              max={4}
              value={params.child}
              onChange={(e) => onChange({ ...params, child: Math.max(0, Number(e.target.value)) })}
            />
          </div>

          <div className="field-group">
            <label><BedDouble size={14} /> Rooms</label>
            <input
              type="number"
              min={1}
              max={5}
              value={params.rooms}
              onChange={(e) => onChange({ ...params, rooms: Math.max(1, Number(e.target.value)) })}
            />
          </div>

          <button className="btn-search" onClick={onSearch}>
            CHECK RATES
          </button>
        </div>
      </div>
    </>
  );
};