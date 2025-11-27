import { useDispatch } from "react-redux";
import { addService } from "../Slice/avionSlice";

export default function VolsService({ vol }) {
  const services = [
    { id: 1, nom: "Repas", prix: 200 },
    { id: 2, nom: "Bagages supplémentaires", prix: 500 },
    { id: 3, nom: "Siège premium", prix: 1000 },
    { id: 4, nom: "Wifi à bord", prix: 150 },
  ];
  const dispatch = useDispatch();

  return (
    <div>
      {services.map((s) => (
        <div key={s.id}>
          <p>
            {`${s.nom}->${s.prix}`}{" "}
            <button
              onClick={() => {
                dispatch(addService({ id: vol.id, service: s }));
              }}
            >
              ajouter
            </button>{" "}
          </p>
        </div>
      ))}
    </div>
  );
}
