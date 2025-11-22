import { useState } from 'react';

const RegisterPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmarPassword, setConfirmarPassword] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [type, setType] = useState("success");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password || !confirmarPassword) {
      setMensaje("Todos los campos son obligatorios");
      setType("danger");
      return;
    }

    if (password.length < 6) {
      setMensaje("La contraseña debe tener al menos 6 caracteres");
      setType("danger");
      return;
    }

    if (password !== confirmarPassword) {
      setMensaje("Las contraseñas no coinciden");
      setType("danger");
      return;
    }

    setMensaje("Registro exitoso");
    setType("success");

    // limpiar
    setEmail("");
    setPassword("");
    setConfirmarPassword("");
  };

  return (
    <div className="container mt-4" style={{ maxWidth: "400px" }}>
      <h2 className="mb-3 text-center">Registro</h2>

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
          className="form-control mb-2"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <input
          type="password"
          className="form-control mb-3"
          placeholder="Confirmar contraseña"
          value={confirmarPassword}
          onChange={(e) => setConfirmarPassword(e.target.value)}
        />

        <button className="btn btn-primary w-100" type="submit">
          Registrarse
        </button>
      </form>

      {mensaje && (
        <div className={`alert alert-${type} mt-3`}>{mensaje}</div>
      )}
    </div>
  );
};

export default RegisterPage;
