import { useSelector } from "react-redux";
import VolsService from "./VolsService";

export default function VolsDetails({ Res }) {
  // vol الحالي من Redux state
  const vol = useSelector((state) =>
    state.avions.vols.find((v) => v.id === Res?.id)
  );

  if (!vol) return <p>Choisissez un vol</p>;

  const totalPrix =
    vol.prix + (vol.services || []).reduce((sum, s) => sum + s.prix, 0);

  return (
    <div>
      <h1 style={{ textAlign: "center" }}>Details de vol</h1>
      <div>
        <p>
          <b>Depart:</b> {vol.villeDepart}
        </p>
        <p>
          <b>Arrivée:</b> {vol.villeArrivee}
        </p>
        <p>
          <b>Prix:</b> {vol.prix} DH
        </p>
      </div>

      <h3>Services disponibles</h3>
      <VolsService vol={vol} />

      <p>
        <b>Total à payer:</b> {totalPrix} DH
      </p>
    </div>
  );
}
