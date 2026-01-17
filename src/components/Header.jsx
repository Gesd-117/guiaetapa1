import { Link, useNavigate } from "react-router-dom"


import { FaSun, FaMoon } from 'react-icons/fa'
import { FaTable } from "react-icons/fa";
import { IoMdCart } from "react-icons/io";
import { useState } from "react";
import FiltroCategorias from "./Filtrocategorias";
import { useCarrito } from "../context/CarritoContext";
import CarritoModal from "./CarritoModal";
import CarritoOffcanvas from "./CarritoOffcanvas";
const Header = ({ darkMode, toggleTheme }) => {
    const { carrito } = useCarrito();
    const [txtbuscar, setTxtbuscar] = useState('');

    const manejoTxt = (event) => {
        setTxtbuscar(event.target.value);
    };

    const navigate = useNavigate();
    const manejoEnvio = (event) => {
        event.preventDefault();
        navigate('/busquedas', {
            state: txtbuscar,
        });

    };
    return (
        <>
            <nav className="navbar navbar-expand-lg  bg-body-tertiary">
                <div className="container-fluid">
                    <a className="navbar-brand" href="#">DUMMY JSON</a>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon" />
                    </button>
                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
                            <li className="nav-item">
                                <Link to={'/inicio'} className="nav-link active" aria-current="page" href="#">Inicio</Link>
                            </li>
                            <li className="nav-item">
                                <Link to={'/movil'} className="nav-link" href="#">Movil</Link>
                            </li>
                            <li className="nav-item">
                                <Link to={'/laptop'} className="nav-link" href="#">Laptops</Link>
                            </li>
                            <li className="nav-item">
                                <Link to={'/tienda'} className="nav-link" href="#">Tienda</Link>
                            </li>

                            <li className="nav-item dropdown">
                                <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                    Categorias
                                </a>
                                <ul className="dropdown-menu">
                                    <FiltroCategorias />
                                </ul>
                            </li>
                            <li className="nav-item dropdown">
                                <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                    Resumen
                                </a>
                                <ul className="dropdown-menu">
                                    <li><Link to={'/resumen'} class="dropdown-item" href="#">Resumen</Link></li>
                                    <li><Link to={'/autoevaluacion'} class="dropdown-item" href="#">Autoevaluacion</Link></li>
                                    <li><Link to={'/glosario'} class="dropdown-item" href="#">Glosario</Link></li>
                                </ul>
                            </li>

                        </ul>
                        <form className="d-flex" role="search" onSubmit={manejoEnvio}>
                            <input value={txtbuscar} onChange={manejoTxt} className="form-control me-2" type="search" placeholder="Search" aria-label="Search" />
                            <button className="btn btn-outline-success" type="submit">Ok</button>
                        </form>
                        <button onClick={toggleTheme} className="btn btn-dark btn-sm ">
                            {darkMode ? <FaSun /> : <FaMoon />}
                        </button>
                        {carrito.length >= 0 && (
                            <button
                                type="button"
                                className="btn btn-outline-warning me-2"
                                data-bs-toggle="modal"
                                data-bs-target="#carritoModal">
                                <div className="d-flex justify-content-between align-items-center gap-2">
                                    <FaTable /><span className="badge bg-danger m-1">{carrito.length}</span>
                                </div>
                            </button>
                        )}
                        {carrito.length >= 0 && (
                            <button
                                type="button"
                                className="btn btn-outline-primary me-2"
                                data-bs-toggle="offcanvas"
                                data-bs-target="#carritoOffcanvas">
                                <div className="d-flex justify-content-between align-items-center gap-2">
                                    <IoMdCart /><span className="badge bg-danger m-1">{carrito.length}</span>
                                </div>
                            </button>
                        )}
                    </div>
                </div>
            </nav>
            <CarritoModal/>
            <CarritoOffcanvas carrito={carrito}/>
        </>
    )
}

export default Header