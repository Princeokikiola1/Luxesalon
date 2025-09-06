import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home"; // Home contains Hero, About, Services, etc.
import HairStyling from "./pages/HairStyling";
import SpaWellness from "./pages/SpaWellness";
import MakeupBeauty from "./pages/MakeupBeauty";
import NailCare from "./pages/NailCare";

function App() {
  return (
    <div className="font-sans">
    <Navbar />

      <Routes>
        {/* Main homepage with all sections */}
        <Route path="/" element={<Home />} />

        {/* Individual service pages */}
        <Route path="/hair-styling" element={<HairStyling />} />
        <Route path="/spa-wellness" element={<SpaWellness />} />
        <Route path="/makeup-beauty" element={<MakeupBeauty />} />
        <Route path="/nail-care" element={<NailCare />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;
