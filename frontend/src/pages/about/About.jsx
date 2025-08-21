import { useEffect } from "react";

function About() {
  useEffect(() => {
    document.body.classList.add("about-page");
    return () => document.body.classList.remove("about-page");
  }, []);

  return (
    <div className="about-container">
      <h1 className="about-title">Sobre Seguros IDAT</h1>
      <p className="about-text">
        En Seguros IDAT ofrecemos la mejor cobertura para tu vehículo con planes
        adaptados a tus necesidades. Nuestro compromiso es tu seguridad y
        tranquilidad en la carretera.
      </p>
    </div>
  );
}

export default About;
