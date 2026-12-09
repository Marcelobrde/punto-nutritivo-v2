function ReservationSubmit({
    modoAdmin,
    modoEdicion,
    deshabilitado
}) {
    const textoBoton =
        modoEdicion
            ? "Guardar cambios"
            : modoAdmin
                ? "Registrar Reserva"
                : "Reservar Mesa";

    return (
        <>
            <div className="d-grid">
                <button
                    type="submit"
                    className="btn btn-custom btn-lg"
                    disabled={deshabilitado}
                >
                    {textoBoton}
                </button>
            </div>

            {!modoAdmin && (
                <small className="d-block text-muted mt-3">
                    Las reservas tienen una duración de
                    {" "}
                    2 horas. Existe una tolerancia máxima
                    de 30 minutos para presentarse.
                    Transcurrido ese periodo la reserva
                    podrá cancelarse.
                </small>
            )}
        </>
    );
}

export default ReservationSubmit;
