import {memo} from "react";

function WeatherCard({
    clima,
    cargando,
    error,
    sinPronostico
}) {
    if (cargando) {
        return (
            <div
                className="alert alert-info mt-3 weather-result"
                role="status"
            >
                Consultando pronóstico...
            </div>
        );
    }

    if (error) {
        return (
            <div
                className="alert alert-warning mt-3 weather-result"
                role="alert"
            >
                {error}
            </div>
        );
    }

    if (sinPronostico) {
        return (
            <div
                className="alert alert-secondary mt-3 weather-result"
                role="status"
            >
                El pronóstico todavía no está
                disponible para esta fecha.
                La reserva puede continuar
                normalmente.
            </div>
        );
    }

    if (!clima) {
        return null;
    }

    return (
        <div className="card border-success mt-3 weather-result">
            <div className="card-body">
                <div className="d-flex align-items-center gap-3">
                    <div
                        aria-hidden="true"
                        style={{
                            fontSize: "2.5rem"
                        }}
                    >
                        {clima.icono}
                    </div>

                    <div>
                        <h5 className="mb-1">
                            Pronóstico para su visita
                        </h5>

                        <p className="mb-1">
                            <strong>
                                {clima.descripcion}
                            </strong>
                            {" · "}
                            {clima.ubicacion}
                        </p>

                        <p className="mb-0 text-muted">
                            Mínima:
                            {" "}
                            {clima.temperaturaMinima} °C
                            {" · "}
                            Máxima:
                            {" "}
                            {clima.temperaturaMaxima} °C
                            {" · "}
                            Precipitación:
                            {" "}
                            {
                                clima
                                    .probabilidadPrecipitacion
                            }
                            %
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default memo(
    WeatherCard
);