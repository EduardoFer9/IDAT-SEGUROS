import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import FormInput from "../../components/formImput/FormImput";
import api from "../../services/api";
import "./Datos.css";

function Datos() {
  const location = useLocation();
  const navigate = useNavigate();

  // 🔹 Recibimos la placa desde Verify.jsx (o Home.jsx en flujo directo)
  const placa = location.state?.placa;

  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [tipoDocumento, setTipoDocumento] = useState("DNI");
  const [numeroDocumento, setNumeroDocumento] = useState("");

  // Si no hay placa → regresar a Home
  useEffect(() => {
    if (!placa) {
      alert("No se recibió la placa desde la pantalla inicial");
      navigate("/");
    }
  }, [placa, navigate]);

  const validarEmail = (correo) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);

  const handleNumeroDocumentoChange = (e) => {
    const valor = e.target.value;
    if (/^\d{0,8}$/.test(valor)) setNumeroDocumento(valor);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !tipoDocumento || !numeroDocumento) {
      alert("Completa todos los campos obligatorios");
      return;
    }
    if (!validarEmail(email)) {
      alert("Correo electrónico inválido");
      return;
    }
    if (numeroDocumento.length !== 8) {
      alert("El número de documento debe tener exactamente 8 dígitos");
      return;
    }

    try {
      // ✅ Crear cliente
      const clienteRes = await api.post("/clientes", {
        nombre: nombre.trim() || "Usuario Nuevo",
        correo: email,
        tipoDocumento,
        numeroDocumento
      });

      let vehiculoRes;

      try {
        // ✅ Intentar crear vehículo con la placa que viene desde Home.jsx
        vehiculoRes = await api.post("/vehiculos", {
          placa: placa,
          modelo: "Modelo genérico",
          uso: "Particular",
          clienteId: clienteRes.data.id
        });
      } catch (error) {
        if (error.response && error.response.status === 409) {
          // 🚨 Vehículo ya existe → obtenerlo
          const vehiculoExistente = await api.get(`/vehiculos/placa/${placa}`);
          vehiculoRes = { data: vehiculoExistente.data };
        } else {
          throw error;
        }
      }

      // ✅ Guardar en localStorage para usarlo en Planes.jsx
      localStorage.setItem("cliente", JSON.stringify(clienteRes.data));
      localStorage.setItem("vehiculo", JSON.stringify(vehiculoRes.data));

      // ✅ Redirigir a /planes
      navigate("/planes");

    } catch (err) {
      console.error("Error registrando cliente o vehículo:", err);
      alert(err.response?.data?.message || "Error al registrar los datos");
    }
  };

  return (
    <div className="page-container">
      <div className="card-box">
        <h1>Ingresa tus datos</h1>
        <form onSubmit={handleSubmit}>
          <FormInput
            label="Nombre (opcional)"
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Ej: Juan Pérez"
          />

          <FormInput
            label="Correo"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="correo@ejemplo.com"
          />

          <div className="mb-3">
            <label className="form-label">Tipo de Documento</label>
            <select
              className="form-select"
              value={tipoDocumento}
              onChange={(e) => setTipoDocumento(e.target.value)}
            >
              <option value="DNI">DNI</option>
              <option value="CARNET DE EXTRANJERIA">
                Carnet de Extranjería
              </option>
            </select>
          </div>

          <FormInput
            label="Número de Documento"
            type="text"
            value={numeroDocumento}
            onChange={handleNumeroDocumentoChange}
            placeholder="Ej: 12345678"
          />

          <button className="btn btn-primary w-100 mt-3">Continuar</button>
        </form>
      </div>
    </div>
  );
}

export default Datos;
