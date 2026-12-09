function ReservationStatusCard({ reserva }) {
    const configuracionEstado = {
        pendiente: {
            titulo: "Reserva pendiente",
            clase: "alert-success",
            mensaje:
                "La reserva está activa. Recuerde presentarse con un máximo de 30 minutos de tolerancia."
        },
        cumplida: {
            titulo: "Reserva cumplida",
            clase: "alert-primary",
            mensaje:
                "La reserva fue atendida correctamente. Gracias por visitar Punto Nutritivo."
        },
        cancelada: {
            titulo: "Reserva cancelada",
            clase: "alert-warning",
            mensaje:
                "La reserva fue cancelada y ya no bloquea una mesa."
        }
    };

    const estado =
        configuracionEstado[
            reserva.estado
        ] || {
            titulo: "Estado desconocido",
            clase: "alert-secondary",
            mensaje:
                "No se pudo determinar el estado actual de la reserva."
        };

    return (
        <div className="card card-custom mt-4 reservation-status-result">
            <div className="card-body p-4">
                <div
                    className={
                        `alert ${estado.clase}`
                    }
                >
                    <h5 className="mb-2">
                        {estado.titulo}
                    </h5>

                    <p className="mb-0">
                        {estado.mensaje}
                    </p>
                </div>

                <h5 className="section-title mb-3">
                    Detalles de la reserva
                </h5>

                <div className="row g-3">
                    <div className="col-12 col-md-6">
                        <strong>Código:</strong>
                        <div>{reserva.codigo}</div>
                    </div>

                    <div className="col-12 col-md-6">
                        <strong>Cliente:</strong>
                        <div>{reserva.nombre}</div>
                    </div>

                    <div className="col-12 col-md-6">
                        <strong>Fecha:</strong>
                        <div>{reserva.fecha}</div>
                    </div>

                    <div className="col-12 col-md-6">
                        <strong>Hora:</strong>
                        <div>{reserva.hora}</div>
                    </div>

                    <div className="col-12 col-md-6">
                        <strong>Mesa asignada:</strong>
                        <div>
                            Mesa {reserva.mesaId}
                        </div>
                    </div>

                    <div className="col-12 col-md-6">
                        <strong>Personas:</strong>
                        <div>{reserva.personas}</div>
                    </div>
                </div>

                {
                    reserva.climaPrevisto ? (
                        <div className="alert alert-info mt-4 mb-0">
                            <h6 className="mb-2">
                                Pronóstico registrado
                            </h6>

                            <p className="mb-1">
                                <strong>
                                    {
                                        reserva
                                            .climaPrevisto
                                            .descripcion
                                    }
                                </strong>
                            </p>

                            <p className="mb-0">
                                Temperatura mínima:
                                {" "}
                                {
                                    reserva
                                        .climaPrevisto
                                        .temperaturaMinima
                                }
                                °C
                                {" · "}
                                Temperatura máxima:
                                {" "}
                                {
                                    reserva
                                        .climaPrevisto
                                        .temperaturaMaxima
                                }
                                °C
                                {" · "}
                                Precipitación:
                                {" "}
                                {
                                    reserva
                                        .climaPrevisto
                                        .probabilidadPrecipitacion
                                }
                                %
                            </p>
                        </div>
                    ) : (
                        <div className="alert alert-secondary mt-4 mb-0">
                            Esta reserva no tiene un pronóstico
                            meteorológico registrado.
                        </div>
                    )
                }

            </div>
        </div>
    );
}

export default ReservationStatusCard;