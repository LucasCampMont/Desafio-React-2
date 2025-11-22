const Navbar = ({ setPage }) => {
  const total = 25000;
  const token = false;

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-dark shadow-sm">
      <div className="container d-flex justify-content-between align-items-center">

        <a href="#" className="navbar-brand fw-bold fs-4 text-danger">
          Pizzería Mamma Mia
        </a>

        <div className="d-flex gap-2">
          <button 
            className="btn btn-outline-primary"
            onClick={() => setPage("home")}
          >
            Inicio
          </button>

          {token ? (
            <>
              <button className="btn btn-outline-success">Perfil</button>
              <button className="btn btn-outline-danger">Salir</button>
            </>
          ) : (
            <>
              <button 
                className="btn btn-outline-primary"
                onClick={() => setPage("login")}
              >
                Iniciar Sesión
              </button>

              <button 
                className="btn btn-outline-secondary"
                onClick={() => setPage("register")}
              >
                Registrarse
              </button>
            </>
          )}

          <button className="btn btn-warning">
            🛒 Total: ${total}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
