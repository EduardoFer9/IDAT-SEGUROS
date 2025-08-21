import { useEffect, useState } from "react";
import api from "../../services/api";
import { useNavigate } from "react-router-dom";
import "./Planes.css";

// Importa las imágenes
import planBasicoImg from "../../img/plan_basico.jpg";
import planPremiumImg from "../../img/plan_premium.jpg";
import planFullImg from "../../img/plan_full.jpg";

// Diccionario de imágenes
const imagenes = {
  "plan_basico.jpg": planBasicoImg,
  "plan_premium.jpg": planPremiumImg,
  "plan_full.jpg": planFullImg
};

const Planes = () => {
  const [planes, setPlanes] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const vehiculoData = JSON.parse(localStorage.getItem("vehiculo"));
    if (!vehiculoData || !vehiculoData.tipoVehiculo) {
      alert("No se recibieron datos del cliente o vehiculo");
      navigate("/datos");
      return;
    }

    const tipo = vehiculoData.tipoVehiculo;
    api
      .get(`/planes?tipoVehiculo=${tipo}`) 
      .then((res) => {
        setPlanes(res.data);
      })
      .catch((err) => {
        console.error("❌ Error API:", err);
        alert("Error cargando planes");
      });
  }, [navigate]);
const handleCotizar = async (plan) => {
  try {
    const cliente = JSON.parse(localStorage.getItem("cliente"));
    const vehiculo = JSON.parse(localStorage.getItem("vehiculo"));

    if (!cliente || !vehiculo) {
      alert("Faltan datos para cotizar");
      return;
    }

    const nuevaCotizacion = {
      clienteId: cliente.idCliente || cliente.id, 
      vehiculoId: vehiculo.idVehiculo || vehiculo.id,
      planId: plan.idPlan || plan.id
    };

    // Guardar en API
    await api.post("/cotizaciones", nuevaCotizacion);

    // Guardar plan en localStorage
    localStorage.setItem("plan", JSON.stringify(plan));

    // Redirigir a Finalizar.jsx
    navigate("/finalizar");

  } catch (error) {
    console.error("❌ Error al registrar la cotización:", error);
    alert("Error registrando la cotización");
  }
};

  return (
    <div className="planes-container">
      {planes.map((plan) => (
        <div key={plan.id} className="plan-card">
          <img
            src={imagenes[plan.imagen]} 
            alt={plan.nombre}
            className="plan-image"
          />
          <div className="plan-info">
            <h4>{plan.nombre}</h4>
            <p>{plan.descripcion}</p>
            <p><strong>Precio:</strong> S/.{plan.precio}</p>
          </div>
          <div className="plan-actions">
            <button
              className="btn btn-primary w-100"
              onClick={() => handleCotizar(plan)}
            >
              Cotizar
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Planes;
