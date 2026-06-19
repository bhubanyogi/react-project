import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import ComponentsPage from "./pages/ComponentsPage";
import PropsPage from "./pages/PropsPage";
import StatePage from "./pages/StatePage";
import EffectPage from "./pages/EffectPage";
import StoragePage from "./pages/StoragePage";
import TeamPage from "./pages/TeamPage";
import RouterPage from "./pages/RouterPage";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/components" element={<ComponentsPage />} />
        <Route path="/props" element={<PropsPage />} />
        <Route path="/state" element={<StatePage />} />
        <Route path="/effect" element={<EffectPage />} />
        <Route path="/storage" element={<StoragePage />} />
        <Route path="/team" element={<TeamPage />} />
        <Route
  path="/router"
  element={<RouterPage />}
/>
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;