import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import FormInput from "../../components/formImput/FormImput";
import api from "../../services/api";
import "./Home.css";

function Home() {
  const location = useLocation();
  const navigate = useNavigate();
  const [placa, setPlaca] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [aceptado, setAceptado] = useState(false);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (location.state?.error) {
      setErrorMessage(location.state.error);
      if (location.state?.placa) setPlaca(location.state.placa);
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location, navigate]);

  const handleChange = (e) => {
    let valor = e.target.value.toUpperCase();
    if (/^[A-Z0-9-]*$/.test(valor)) {
      setPlaca(valor);
    } else {
      setPlaca("");
      alert(
        "Caracter inválido. Solo se permiten letras, números y un guion (-). Ej: ABC-123"
      );
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!placa.trim()) {
      alert("Ingrese una placa");
      return;
    }

    if (!aceptado) {
      setShowModal(true);
      return;
    }

    try {
      // Llamada al backend para obtener el vehículo
      const response = await api.get(`/vehiculos/placa/${placa}`);
      const vehiculo = response.data;

      // Navegar a Verify con toda la info necesaria
      navigate("/verify", {
        state: {
          placa: vehiculo.placa,
          marca: vehiculo.marca,
          modelo: vehiculo.modelo,
          anio: vehiculo.año,
          tipoVehiculo: vehiculo.tipoVehiculo,
        },
      });
    } catch (err) {
      if (err.response?.status === 404) {
        alert("La placa no ha sido encontrada");
      } else {
        console.error("Error verificando placa:", err);
      }
    }
  };

  return (
    <div className="main-container">
      <div className="form-box">
        <h1 className="mb-4">Cotiza tu seguro</h1>

        {errorMessage && (
          <div className="alert alert-danger" role="alert">
            {errorMessage}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <FormInput
            label="Placa"
            type="text"
            value={placa}
            onChange={handleChange}
            placeholder="Ej: DDD-444"
          />

          <div className="form-check mt-3">
            <input
              type="checkbox"
              id="terminos"
              className="form-check-input"
              checked={aceptado}
              onChange={(e) => setAceptado(e.target.checked)}
            />
            <label htmlFor="terminos" className="form-check-label">
              Acepto los{" "}
              <span
                className="terminos-link"
                onClick={() => setShowModal(true)}
              >
                Términos y Condiciones
              </span>
            </label>
          </div>

          <button className="btn btn-primary w-100 mt-3">Cotizar</button>
        </form>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Términos y Condiciones</h2>
            <p>
              Aquí van los términos y condiciones de SegurosIDAT. Al continuar,
              confirmas que has leído y aceptas todos los términos.
            </p>
            <button
              className="btn btn-success mt-3"
              onClick={() => {
                setAceptado(true);
                setShowModal(false);
              }}
            >
              Aceptar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;
