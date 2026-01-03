import { Routes, Route, Navigate } from "react-router-dom";
import Characters from "../pages/Characters";
import CharacterDetails from "../pages/CharacterDetails";
import Episodes from "../pages/Episodes";
import EpisodeDetails from "../pages/EpisodeDetails";

export default function Router() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/characters" />} />
      <Route path="/characters" element={<Characters />} />
      <Route path="/characters/:id" element={<CharacterDetails />} />
      <Route path="/episodes" element={<Episodes />} />
      <Route path="/episodes/:id" element={<EpisodeDetails />} />
    </Routes>
  );
}
