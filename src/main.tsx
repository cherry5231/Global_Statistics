import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import "./index.css";
import App from "./App";
import SubSaharanAfrica from "./Sub-Saharan-Africa";
import Oceania from "./oceania";
import AustraliaandNewZealand from "./Australia-and-New-Zealand";
import WANA from "./WANA";
import CSA from "./CSA";
import LAC from "./LAC";
import ASIA from "./ASIA";
import Africa from "./Africa";
import ScrollToTop from "./ScrollToTop";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>

      <ScrollToTop />

      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/Sub-Saharan-Africa" element={<SubSaharanAfrica />} />
        <Route path="/Oceania" element={<Oceania />} />
        <Route path="/Australia-and-New-Zealand" element={<AustraliaandNewZealand />} />
        <Route path="/WANA" element={<WANA />} />
        <Route path="/CSA" element={<CSA />} />
        <Route path="/LAC" element={<LAC />} />
        <Route path="/ASIA" element={<ASIA />} />
        <Route path="/Africa" element={<Africa />} />
      </Routes>

    </BrowserRouter>
  </StrictMode>
);