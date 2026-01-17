import React from 'react'
import { useCarrito } from '../context/CarritoContext'
import { formatCurrency } from './util/funciones'

const CarritoModal = () => {
    const { carrito } = useCarrito()
    return (
        <div className="modal fade" id="carritoModal" tabIndex={-1} aria-labelledby="exampleModalLabel" aria-hidden="true">
            <div className="modal-dialog modal-lg">
                <div className="modal-content">
                    <div className="modal-header">
                        <h1 className="modal-title fs-5" id="exampleModalLabel">Detalle de la Compra</h1>
                        <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" />
                    </div>
                    <div className="modal-body">

                        <table className='table table-bordered table-hover'>
                            <thead>
                                <tr className='text-center'>
                                    <th>#</th>
                                    <th>Imagen</th>
                                    <th>Nombre</th>
                                    <th>Precio</th>
                                    <th>Cantidad</th>
                                    <th>Total</th>

                                </tr>
                            </thead>
                            <tbody>
                                {carrito.map((item, index) => (
                                    <tr>
                                        <td className='text-center'>{index +1}</td>
                                        <td className='text-center'><img src={item.thumbnail} alt="img" className='img-fluid' width={60} /></td>
                                        <td>{item.title}</td>
                                        <td className='text-center'>{item.price}$</td>
                                        <td className='text-center'>{item.cantidad}</td>
                                        <td className='text-center'>{formatCurrency(item.price * item.cantidad)}$</td>
                                    </tr>
                                    ))}
                            </tbody>
                            <tfoot>
                                <tr className='text-center'>
                                    <td colSpan={4}></td>
                                    <td>total cant</td>
                                    <td>total gen</td>
                                </tr>
                            </tfoot>
                        </table>

                        <div className="modal-footer">
                            <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Cerrar</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    )
}

export default CarritoModal