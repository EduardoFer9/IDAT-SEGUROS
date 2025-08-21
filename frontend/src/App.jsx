import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";
import Home from "./pages/home/Home";
import Verify from "./pages/verify/Verify";
import Datos from "./pages/datos/Datos";
import Planes from "./pages/Planes/Planes";
import Finalizar from "./pages/Finalizar/Finalizar";
import About from "./pages/about/About";
import "./App.css";

function App() {
  return (
    <Router>
      <Navbar />
      <div className="container my-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/verify" element={<Verify />} />
          <Route path="/datos" element={<Datos />} />
          <Route path="/planes" element={<Planes />} />
          <Route path="/finalizar" element={<Finalizar />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </div>
      <Footer />
    </Router>
  );
}

export default App;
