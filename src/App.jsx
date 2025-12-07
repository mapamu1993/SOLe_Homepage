import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/common/Navbar";
import Footer from "./components/common/Footer";

import Homepage from "./pages/Homepage";

const About = () => (
  <div className="p-10">
    <h1>Página Sobre Nosotros</h1>
  </div>
);
const Services = () => (
  <div className="p-10">
    <h1>Página de Servicios</h1>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/nosotros" element={<About />} />
        <Route path="/servicios" element={<Services />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
