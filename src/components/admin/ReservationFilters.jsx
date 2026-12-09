import {memo} from "react";

function ReservationFilters({
    busqueda,
    filtroEstado,
    onBusquedaChange,
    onFiltroChange,
    onLimpiar
}) {
    const hayFiltros =
        busqueda !== "" ||
        filtroEstado !== "todas";

    return (
        <div className="card card-custom mb-4">
            <div className="card-body">
                <h5 className="section-title mb-3">
                    Buscar y filtrar reservas
                </h5>

                <div className="row g-3">
                    <div className="col-12 col-md-7">
                        <label
                            className="form-label"
                            htmlFor="busquedaReserva"
                        >
                            Buscar reserva
                        </label>

                        <input
                            id="busquedaReserva"
                            type="search"
                            className="form-control"
                            value={busqueda}
                            onChange={(e) =>
                                onBusquedaChange(
                                    e.target.value
                                )
                            }
                            placeholder="Código, cliente o DNI"
                        />
                    </div>

                    <div className="col-12 col-md-3">
                        <label
                            className="form-label"
                            htmlFor="filtroEstado"
                        >
                            Estado
                        </label>

                        <select
                            id="filtroEstado"
                            className="form-select"
                            value={filtroEstado}
                            onChange={(e) =>
                                onFiltroChange(
                                    e.target.value
                                )
                            }
                        >
                            <option value="todas">
                                Todas
                            </option>

                            <option value="pendiente">
                                Pendientes
                            </option>

                            <option value="cumplida">
                                Cumplidas
                            </option>

                            <option value="cancelada">
                                Canceladas
                            </option>
                        </select>
                    </div>

                    <div className="col-12 col-md-2 d-flex align-items-end">
                        <button
                            type="button"
                            className="btn btn-outline-secondary w-100"
                            onClick={onLimpiar}
                            disabled={!hayFiltros}
                        >
                            Limpiar
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default memo(
    ReservationFilters
);