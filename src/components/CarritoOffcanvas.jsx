import React, { useEffect, useState } from 'react'
import { useCarrito } from '../context/CarritoContext'
import { formatCurrency, formatNumber } from './util/funciones';


const CarritoOffcanvas = ({ carrito }) => {
    const { actualizarCantidad, eliminarDelCarrito, vaciarCarrito, enviarPedido } = useCarrito()
    const [total, setTotal] = useState(0);

    // Calcular total cada vez que cambia el carrito
    useEffect(() => {
        const suma = carrito.reduce((acc, item) => acc + (item.price * item.cantidad), 0);
        setTotal(suma);
    }, [carrito]);
    return (
        <div className="offcanvas offcanvas-end" tabIndex={-1} id="carritoOffcanvas" aria-labelledby="offcanvasRightLabel">
            <div className="offcanvas-header">
                <h5 className="offcanvas-title fs-3" id="offcanvasRightLabel">Detalles</h5>
                <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close" />
            </div>
            <div className="fs-4 ms-3">
                <p><strong>Total Productos:</strong> {formatNumber(carrito.reduce((acc, item) => acc + item.cantidad, 0))}</p>
                <p><strong>Total a Pagar:</strong> {formatCurrency(total.toFixed(2))}$</p>
            </div>
            <div className="offcanvas-body ">

                {carrito.map((item) => (
                    <div className='card mb-4'>
                        <div className='card-header'>
                            <p className='fs-4 text-center fw-bold'>{item.title}</p>
                            <img src={item.thumbnail} alt="" className="img-fluid" />
                        </div>
                        <table className='card-body text-center'>
                            <tr>
                                <td>Precio</td>
                                <td></td>
                                <td>Cantidad</td>
                                <td></td>
                                <td>Total</td>
                            </tr>
                            <tr>
                                <td> {item.price}</td>
                                <td>X</td>
                                <td>{item.cantidad}</td>
                                <td>=</td>
                                <td>{item.price * item.cantidad}</td>
                            </tr>
                        </table>
                        <div className='card-footer'>
                            <div className="d-flex justify-content-center gap-3">
                                <button
                                    className="btn btn-sm btn-success"
                                    onClick={() => actualizarCantidad(item.id, item.cantidad + 1)}
                                >
                                    + Agregar
                                </button>
                                <button
                                    className="btn btn-sm btn-danger"
                                    onClick={() => actualizarCantidad(item.id, item.cantidad - 1)}
                                >
                                    - Restar
                                </button>
                                <button
                                    className="btn btn-sm btn-outline-danger"
                                    onClick={() => eliminarDelCarrito(item.id)}
                                >
                                    Eliminar
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
                <div className="mt-3">
                    <button
                        className="btn btn-danger w-100 mb-2"
                        onClick={vaciarCarrito}
                    >
                        Vaciar Carrito
                    </button>
                    <button onClick={enviarPedido} className="btn btn-primary w-100">
                        📤 Enviar Pedido
                    </button>
                </div>
            </div>
        </div>

    )
}

export default CarritoOffcanvas