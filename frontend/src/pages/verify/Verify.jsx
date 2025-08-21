import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../../services/api";
import "./Verify.css";


function Verify() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [vehiculo, setVehiculo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!state?.placa) {
      alert("No se recibió ninguna placa.");
      navigate("/");
      return;
    }

    const fetchVehiculo = async () => {
      try {
        const response = await api.get(`/vehiculos/placa/${state.placa}`);
        setVehiculo(response.data);
      } catch (error) {
        console.error(error);
        alert("Vehículo no encontrado en la base de datos.");
        navigate("/");
      } finally {
        setLoading(false);
      }
    };

    fetchVehiculo();
  }, [state, navigate]);

  if (loading) {
    return (
      <div className="page-container">
        <div className="card-box">
          <p>Cargando datos del vehículo...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="card-box">
        <h1>Verifica tus datos</h1>
        {vehiculo ? (
          <>
            <p><strong>Placa:</strong> {vehiculo.placa}</p>
            <p><strong>Marca:</strong> {vehiculo.marca}</p>
            <p><strong>Modelo:</strong> {vehiculo.modelo}</p>
            <p><strong>Año:</strong> {vehiculo.año}</p>
            <p><strong>Tipo de Vehículo:</strong> {vehiculo.tipoVehiculo}</p>
            <p><strong>Uso:</strong> {vehiculo.uso}</p>
            <button
              className="btn btn-success w-100"
              onClick={() => navigate("/datos", { state: { placa: state.placa } })}
            >
              Continuar
            </button>
          </>
        ) : (
          <p>Vehículo no encontrado.</p>
        )}
      </div>
    </div>
  );
}

export default Verify;
