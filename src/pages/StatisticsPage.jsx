import {
    useMemo
} from "react";

import {
    useNavigate
} from "react-router-dom";

import useReservations
    from "../hooks/useReservations";

import StatisticCard
    from "../components/statistics/StatisticCard";

import StatisticsBars
    from "../components/statistics/StatisticsBars";

function StatisticsPage() {
    const navigate = useNavigate();

    const {
        reservas
    } = useReservations();

    const estadisticas = useMemo(() => {
        const total =
            reservas.length;

        const pendientes =
            reservas.filter(
                reserva =>
                    reserva.estado ===
                    "pendiente"
            ).length;

        const cumplidas =
            reservas.filter(
                reserva =>
                    reserva.estado ===
                    "cumplida"
            ).length;

        const canceladas =
            reservas.filter(
                reserva =>
                    reserva.estado ===
                    "cancelada"
            ).length;

        const tasaCumplimiento =
            total > 0
                ? Math.round(
                    (cumplidas / total) *
                    100
                )
                : 0;

        const conteoHorarios = {};

        reservas.forEach(
            reserva => {
                const hora =
                    reserva.hora || "Sin hora";

                conteoHorarios[hora] =
                    (
                        conteoHorarios[hora] ||
                        0
                    ) + 1;
            }
        );

        const reservasPorHorario =
            Object.entries(
                conteoHorarios
            )
                .map(
                    ([
                        etiqueta,
                        cantidad
                    ]) => ({
                        etiqueta,
                        cantidad
                    })
                )
                .sort(
                    (a, b) =>
                        a.etiqueta.localeCompare(
                            b.etiqueta
                        )
                );

        const conteoPersonas = {};

        reservas.forEach(
            reserva => {
                const personas =
                    Number(
                        reserva.personas
                    );

                const rango =
                    personas <= 2
                        ? "1 a 2 personas"
                        : personas <= 4
                            ? "3 a 4 personas"
                            : personas <= 6
                                ? "5 a 6 personas"
                                : "7 a 8 personas";

                conteoPersonas[rango] =
                    (
                        conteoPersonas[rango] ||
                        0
                    ) + 1;
            }
        );

        const ordenRangos = [
            "1 a 2 personas",
            "3 a 4 personas",
            "5 a 6 personas",
            "7 a 8 personas"
        ];

        const reservasPorGrupo =
            ordenRangos.map(
                etiqueta => ({
                    etiqueta,
                    cantidad:
                        conteoPersonas[
                            etiqueta
                        ] || 0
                })
            );

        const horarioMasSolicitado =
            reservasPorHorario.reduce(
                (
                    mayor,
                    actual
                ) =>
                    actual.cantidad >
                    mayor.cantidad
                        ? actual
                        : mayor,
                {
                    etiqueta:
                        "Sin datos",
                    cantidad: 0
                }
            );

        const grupoMasFrecuente =
            reservasPorGrupo.reduce(
                (
                    mayor,
                    actual
                ) =>
                    actual.cantidad >
                    mayor.cantidad
                        ? actual
                        : mayor,
                {
                    etiqueta:
                        "Sin datos",
                    cantidad: 0
                }
            );

        return {
            total,
            pendientes,
            cumplidas,
            canceladas,
            tasaCumplimiento,
            reservasPorHorario,
            reservasPorGrupo,
            horarioMasSolicitado,
            grupoMasFrecuente
        };
    }, [reservas]);

    return (
        <main className="main-content">
            <div className="container py-4">
                <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
                    <div>
                        <h1 className="section-title mb-1">
                            Estadísticas de reservas
                        </h1>

                        <p className="text-muted mb-0">
                            Resumen general del historial almacenado.
                        </p>
                    </div>

                    <button
                        type="button"
                        className="btn btn-outline-success"
                        onClick={() =>
                            navigate(
                                "/dashboard"
                            )
                        }
                    >
                        Volver al Dashboard
                    </button>
                </div>

                <div className="row g-3 mb-4 statistics-result">
                    <div className="col-12 col-sm-6 col-xl">
                        <StatisticCard
                            titulo="Total de reservas"
                            valor={
                                estadisticas.total
                            }
                            descripcion="Reservas registradas"
                            claseValor="text-dark"
                        />
                    </div>

                    <div className="col-12 col-sm-6 col-xl">
                        <StatisticCard
                            titulo="Pendientes"
                            valor={
                                estadisticas.pendientes
                            }
                            descripcion="Reservas activas"
                            claseValor="text-success"
                        />
                    </div>

                    <div className="col-12 col-sm-6 col-xl">
                        <StatisticCard
                            titulo="Cumplidas"
                            valor={
                                estadisticas.cumplidas
                            }
                            descripcion="Reservas atendidas"
                            claseValor="text-primary"
                        />
                    </div>

                    <div className="col-12 col-sm-6 col-xl">
                        <StatisticCard
                            titulo="Canceladas"
                            valor={
                                estadisticas.canceladas
                            }
                            descripcion="Reservas anuladas"
                            claseValor="text-warning"
                        />
                    </div>

                    <div className="col-12 col-sm-6 col-xl">
                        <StatisticCard
                            titulo="Cumplimiento"
                            valor={
                                `${estadisticas.tasaCumplimiento}%`
                            }
                            descripcion="Sobre el total registrado"
                            claseValor="text-info"
                        />
                    </div>
                </div>

                <div className="row g-4 mb-4">
                    <div className="col-12 col-lg-6">
                        <StatisticsBars
                            titulo="Reservas por horario"
                            datos={
                                estadisticas
                                    .reservasPorHorario
                            }
                            color="bg-success"
                        />
                    </div>

                    <div className="col-12 col-lg-6">
                        <StatisticsBars
                            titulo="Reservas por tamaño de grupo"
                            datos={
                                estadisticas
                                    .reservasPorGrupo
                            }
                            color="bg-primary"
                        />
                    </div>
                </div>

                <div className="row g-4">
                    <div className="col-12 col-md-6">
                        <div className="card card-custom h-100">
                            <div className="card-body">
                                <h5 className="section-title">
                                    Horario más solicitado
                                </h5>

                                <h3 className="text-success">
                                    {
                                        estadisticas
                                            .horarioMasSolicitado
                                            .etiqueta
                                    }
                                </h3>

                                <p className="text-muted mb-0">
                                    {
                                        estadisticas
                                            .horarioMasSolicitado
                                            .cantidad
                                    }
                                    {" "}
                                    reservas registradas
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="col-12 col-md-6">
                        <div className="card card-custom h-100">
                            <div className="card-body">
                                <h5 className="section-title">
                                    Tamaño de grupo más frecuente
                                </h5>

                                <h3 className="text-primary">
                                    {
                                        estadisticas
                                            .grupoMasFrecuente
                                            .etiqueta
                                    }
                                </h3>

                                <p className="text-muted mb-0">
                                    {
                                        estadisticas
                                            .grupoMasFrecuente
                                            .cantidad
                                    }
                                    {" "}
                                    reservas registradas
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}

export default StatisticsPage;