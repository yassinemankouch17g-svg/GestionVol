import { createSlice } from "@reduxjs/toolkit";
import imageAvion from "./assets/31112.jpg";

const initialState = {
  vols: [
    {
      id: "F201",
      villeDepart: "Rabat",
      villeArrivee: "Alger",
      date: "15-12-2024",
      prix: 1300,
      image: imageAvion,
      services: [],
    },
    {
      id: "F202",
      villeDepart: "Casablanca",
      villeArrivee: "Tunis",
      date: "16-12-2024",
      prix: 1450,
      image: imageAvion,
      services: [],
    },
    {
      id: "F210",
      villeDepart: "Rabat",
      villeArrivee: "Milan",
      date: "24-12-2024",
      prix: 1600,
      image: imageAvion,
      services: [],
    },
    {
      id: "F211",
      villeDepart: "Casablanca",
      villeArrivee: "Athènes",
      date: "25-12-2024",
      prix: 1700,
      image: imageAvion,
      services: [],
    },
    {
      id: "F212",
      villeDepart: "Marrakech",
      villeArrivee: "Prague",
      date: "26-12-2024",
      prix: 1900,
      image: imageAvion,
      services: [],
    },
    {
      id: "F213",
      villeDepart: "Tanger",
      villeArrivee: "Copenhague",
      date: "27-12-2024",
      prix: 2000,
      image: imageAvion,
      services: [],
    },
    {
      id: "F214",
      villeDepart: "Agadir",
      villeArrivee: "Stockholm",
      date: "28-12-2024",
      prix: 2100,
      image: imageAvion,
      services: [],
    },
    {
      id: "F215",
      villeDepart: "Fès",
      villeArrivee: "Varsovie",
      date: "29-12-2024",
      prix: 1800,
      image: imageAvion,
      services: [],
    },
    {
      id: "F216",
      villeDepart: "Oujda",
      villeArrivee: "Budapest",
      date: "30-12-2024",
      prix: 1750,
      image: imageAvion,
      services: [],
    },
  ],
};

const avionSlice = createSlice({
  name: "avions",
  initialState,
  reducers: {
    addService: (state, action) => {
      const vol = state.vols.find((r) => r.id === action.payload.id);

      // ✅ check إذا vol موجود
      if (!vol) {
        console.warn("Vol introuvable avec id:", action.payload.id);
        return;
      }
      if (!Array.isArray(vol.services)) {
        vol.services = [];
      }

      const exists = vol.services.some(
        (s) => s.nom === action.payload.service.nom
      );

      if (!exists) {
        vol.services.push(action.payload.service);
      }
    },
  },
});
export const { addService } = avionSlice.actions;
export default avionSlice.reducer;
