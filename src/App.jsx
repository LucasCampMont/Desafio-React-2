import { useState } from 'react'
import './App.css'

// 🔥 Todos los imports van AQUÍ arriba
import Login from './Components/Login.jsx'
import RegisterPage from './Components/RegisterPage.jsx'
import Navbar from './Components/Navbar.jsx'
import Footer from './Components/Footer.jsx'

function App() {
  const [page, setPage] = useState("login")

  return (
    <>
      <Navbar setPage={setPage} />

      {page === "login" && <Login />}
      {page === "register" && <RegisterPage />}
      {page === "home" && <h1 className="text-center mt-5">Bienvenido a Mamma Mia</h1>}

      <Footer />
    </>
  )
}

export default App
