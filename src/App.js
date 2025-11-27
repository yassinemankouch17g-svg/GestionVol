import { useState } from "react";
import VolsList from "./components/VolsList";
import VolsDetails from "./components/VolsDetails";
import { useSelector } from "react-redux";
function App() {
  const VOLS = useSelector((state) => state.avions.vols);
  const [Res, setRes] = useState(null);
  return (
    <div>
      {console.log(VOLS)}
      <div
        style={{
          textAlign: "center",
          backgroundColor: "rgb(0, 255, 229) ",
          padding: "10px",
        }}
      >
        <h1 style={{ color: "chocolate" }}>Liste des vols</h1>
      </div>
      <div style={{ display: "flex" }}>
        <div style={{ width: "70%" }}>
          <VolsList setRes={setRes} />
        </div>
        <div style={{ width: "30%" }}>
          <VolsDetails Res={Res} />
        </div>
      </div>
    </div>
  );
}

export default App;
