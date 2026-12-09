function ReservationAvailability({
    fecha,
    personas,
    horariosDisponibles
}) {
    const hayDatosParaConsultar =
        fecha && personas;

    const hayHorarios =
        horariosDisponibles.length > 0;

    const textoPersonas =
        personas === "1"
            ? "persona"
            : "personas";

    return (
        <div className="alert alert-success">
            <h5>
                Disponibilidad
            </h5>

            <p className="mb-2">
                Horario de atención:
                {" "}
                13:00 - 21:00
            </p>

            <p className="mb-2">
                Duración por reserva:
                {" "}
                2 horas
            </p>

            <p className="mb-3">
                Última reserva posible:
                {" "}
                19:00
            </p>

            {hayHorarios && (
                <>
                    <hr />

                    <strong>
                        Horarios disponibles para
                        {" "}
                        {personas}
                        {" "}
                        {textoPersonas}:
                    </strong>

                    <div className="mt-2">
                        {horariosDisponibles.map(
                            horario => (
                                <span
                                    key={horario}
                                    className={
                                        "badge bg-success " +
                                        "me-2 mb-2"
                                    }
                                >
                                    {horario}
                                </span>
                            )
                        )}
                    </div>
                </>
            )}

            {hayDatosParaConsultar &&
                !hayHorarios && (
                    <div
                        className={
                            "alert alert-warning " +
                            "mt-3 mb-0"
                        }
                    >
                        No existen horarios
                        disponibles para la fecha
                        y cantidad de personas
                        seleccionadas.
                    </div>
                )}
        </div>
    );
}

export default ReservationAvailability;
