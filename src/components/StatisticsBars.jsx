import {memo} from "react";

function StatisticsBars({
    titulo,
    datos,
    color = "bg-success"
}) {
    const maximo = Math.max(
        ...datos.map(
            elemento => elemento.cantidad
        ),
        1
    );

    return (
        <div className="card card-custom h-100">
            <div className="card-body">
                <h5 className="section-title mb-4">
                    {titulo}
                </h5>

                {
                    datos.length === 0 ? (
                        <p className="text-muted mb-0">
                            No hay datos disponibles.
                        </p>
                    ) : (
                        <div className="d-flex flex-column gap-3">
                            {
                                datos.map(
                                    elemento => {
                                        const porcentaje =
                                            (
                                                elemento.cantidad /
                                                maximo
                                            ) * 100;

                                        return (
                                            <div
                                                key={
                                                    elemento.etiqueta
                                                }
                                            >
                                                <div className="d-flex justify-content-between mb-1">
                                                    <span>
                                                        {
                                                            elemento.etiqueta
                                                        }
                                                    </span>

                                                    <strong>
                                                        {
                                                            elemento.cantidad
                                                        }
                                                    </strong>
                                                </div>

                                                <div
                                                    className="progress"
                                                    role="progressbar"
                                                    aria-label={
                                                        elemento.etiqueta
                                                    }
                                                    aria-valuenow={
                                                        elemento.cantidad
                                                    }
                                                    aria-valuemin="0"
                                                    aria-valuemax={
                                                        maximo
                                                    }
                                                    style={{
                                                        height: "12px"
                                                    }}
                                                >
                                                    <div
                                                        className={
                                                            `progress-bar ${color}`
                                                        }
                                                        style={{
                                                            width:
                                                                `${porcentaje}%`
                                                        }}
                                                    />
                                                </div>
                                            </div>
                                        );
                                    }
                                )
                            }
                        </div>
                    )
                }
            </div>
        </div>
    );
}

export default memo(
    StatisticsBars
);