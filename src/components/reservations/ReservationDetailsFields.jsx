import WeatherCard from "../weather/WeatherCard";

function ReservationDetailsFields({
    formData,
    onChange,
    fechaMinima,
    modoAdmin,
    modoEdicion,
    horariosDisponibles,
    clima,
    cargandoClima,
    errorClima,
    sinPronostico
}) {
    const horaDeshabilitada =
        !formData.fecha ||
        !formData.personas ||
        horariosDisponibles.length === 0;

    return (
        <>
            <h5 className="mb-3">
                Datos de la Reserva
            </h5>

            {modoAdmin && !modoEdicion ? (
                <div className="alert alert-reserva mb-3">
                    Fecha seleccionada:
                    {" "}
                    <strong>
                        {formData.fecha}
                    </strong>
                </div>
            ) : (
                <div className="mb-3">
                    <label className="form-label">
                        Fecha
                    </label>

                    <input
                        type="date"
                        className="form-control"
                        name="fecha"
                        value={formData.fecha}
                        onChange={onChange}
                        min={fechaMinima}
                        required
                    />
                </div>
            )}

            <WeatherCard
                clima={clima}
                cargando={cargandoClima}
                error={errorClima}
                sinPronostico={sinPronostico}
            />

            <div className="mb-3">
                <label className="form-label">
                    Cantidad de Personas
                </label>

                <select
                    className="form-select"
                    name="personas"
                    value={formData.personas}
                    onChange={onChange}
                    required
                >
                    <option value="">
                        Seleccione cantidad
                    </option>

                    <option value="1">
                        1 persona
                    </option>

                    <option value="2">
                        2 personas
                    </option>

                    <option value="3">
                        3 personas
                    </option>

                    <option value="4">
                        4 personas
                    </option>

                    <option value="5">
                        5 personas
                    </option>

                    <option value="6">
                        6 personas
                    </option>

                    <option value="7">
                        7 personas
                    </option>

                    <option value="8">
                        8 personas
                    </option>
                </select>
            </div>

            <div className="mb-4">
                <label className="form-label">
                    Hora
                </label>

                <select
                    className="form-select"
                    name="hora"
                    value={formData.hora}
                    onChange={onChange}
                    disabled={horaDeshabilitada}
                    required
                >
                    <option value="">
                        Seleccione horario
                    </option>

                    {horariosDisponibles.map(
                        horario => (
                            <option
                                key={horario}
                                value={horario}
                            >
                                {horario}
                            </option>
                        )
                    )}
                </select>
            </div>
        </>
    );
}

export default ReservationDetailsFields;
