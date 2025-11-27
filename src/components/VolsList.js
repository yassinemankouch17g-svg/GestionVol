import { useSelector } from "react-redux";

import { useEffect, useState } from "react";
export default function VolsList({ setRes }) {
  const [dateSearch, setdateSearch] = useState("");
  const Vols = useSelector((state) => state.avions.vols);

  const [selectVol, setselectVol] = useState(null);

  useEffect(() => {
    setRes(selectVol);
  }, [selectVol]);

  const normalizeDate = (d) => {
    const [day, month, year] = d.split("-");
    return `${year}-${month}-${day}`;
  };

  const displayVols = dateSearch
    ? Vols.filter((v) => normalizeDate(v.date).includes(dateSearch))
    : Vols;
  return (
    <div style={{ padding: "20px", backgroundColor: "#f5f5f5" }}>
      <input
        type="date"
        value={dateSearch}
        onChange={(e) => {
          setdateSearch(e.target.value);
        }}
      />

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          justifyContent: "center",
        }}
      >
        {displayVols.map((v) => (
          <div
            key={v.id}
            style={{
              border: "1px solid #ccc",
              borderRadius: "10px",
              padding: "15px",
              backgroundColor: "#fff",
              width: "220px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              textAlign: "center",
            }}
          >
            <img
              src={v.image}
              alt="avion"
              style={{ width: "100%", borderRadius: "10px" }}
            />
            <h3 style={{ margin: "10px 0" }}>
              {v.villeDepart} → {v.villeArrivee}
            </h3>
            <p style={{ margin: "5px 0" }}>Prix: {v.prix} DH</p>
            <p style={{ margin: "5px 0" }}>Date: {v.date}</p>
            <button
              onClick={() => {
                setselectVol(v);
              }}
              style={{
                backgroundColor: "yellow",
                border: "none",
                borderRadius: "5px",
                padding: "5px",
              }}
            >
              Réservation
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
