import { useState } from "react";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [type, setType] = useState("success");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validaciones
    if (!email || !password) {
      setMensaje("Todos los campos son obligatorios");
      setType("danger");
      return;
    }

    if (password.length < 6) {
      setMensaje("La contraseña debe tener mínimo 6 caracteres");
      setType("danger");
      return;
    }

    // Login exitoso
    setMensaje("Login exitoso");
    setType("success");

    // Limpiar campos
    setEmail("");
    setPassword("");
  };

  return (
    <div className="container mt-4" style={{ maxWidth: "400px" }}>
      <h2 className="mb-3 text-center">Iniciar sesión</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          className="form-control mb-2"
          placeholder="Correo electrónico"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="form-control mb-3"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="btn btn-primary w-100" type="submit">
          Ingresar
        </button>
      </form>

      {mensaje && (
        <div className={`alert alert-${type} mt-3`}>{mensaje}</div>
      )}
    </div>
  );
};

export default LoginPage;
