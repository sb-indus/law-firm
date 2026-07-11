import { useEffect } from "react";
import { Routes, Route } from "react-router-dom";

import AOS from "aos";
import "aos/dist/aos.css";

import Home from "./pages/Home";
import KhulaLawyerLahore from "./pages/KhulaLawyerLahore";

function App() {
  useEffect(() => {
    AOS.init({
      duration: 900,
      easing: "ease-out-cubic",
      once: true,
      offset: 80,
    });
  }, []);

  return (
    <Routes>
      <Route
        path="/"
        element={<KhulaLawyerLahore />}
      />

      <Route
        path="/home"
        element={<Home />}
      />
    </Routes>
  );
}

export default App;