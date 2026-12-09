import {
    useCallback,
    useMemo,
    useState
} from "react";

import {useNavigate} from "react-router-dom";
import {cerrarSesionAdmin} from "../services/authService";

import AdminCalendar from "../components/admin/AdminCalendar";
import AdminReservationModal from "../components/admin/AdminReservationModal";
import EditReservationModal from "../components/admin/EditReservationModal";
import MonthlySummary from "../components/admin/MonthlySummary";
import ReservationFilters from "../components/admin/ReservationFilters";
import ReservationList from "../components/admin/ReservationList";
import useReservations from "../hooks/useReservations";


function DashboardPage() {

    const navigate = useNavigate();

        const {
            reservas,
            cambiarEstado,
            borrarReserva,
        } = useReservations();

    const hoy = new Date();

    const crearFechaLocal = (
        anio,
        mes,
        dia
    ) => {

        const mesFormateado =
            String(mes + 1).padStart(
                2,
                "0"
            );

        const diaFormateado =
            String(dia).padStart(
                2,
                "0"
            );

        return `${anio}-${mesFormateado}-${diaFormateado}`;

    };

    const fechaInicial =
        crearFechaLocal(
            hoy.getFullYear(),
            hoy.getMonth(),
            hoy.getDate()
        );

    const [
        fechaSeleccionada,
        setFechaSeleccionada
    ] = useState(fechaInicial);

    const [
        mesActual,
        setMesActual
    ] = useState(
        new Date(
            hoy.getFullYear(),
            hoy.getMonth(),
            1
        )
    );

    const [
        reservaSeleccionada,
        setReservaSeleccionada
    ] = useState(null);

    const [
        mostrarFormulario,
        setMostrarFormulario
    ] = useState(false);

    const [
        busqueda,
        setBusqueda
    ] = useState("");

    const [
        filtroEstado,
        setFiltroEstado
    ] = useState("todas");

    const seleccionarFecha = useCallback(
        (fecha) => {
            setFechaSeleccionada(fecha);
            setReservaSeleccionada(null);
        },
        [
            setFechaSeleccionada,
            setReservaSeleccionada
        ]
    );

    const cambiarBusqueda = useCallback(
        (valor) => {
            setBusqueda(valor);
            setReservaSeleccionada(null);
        },
        [
            setBusqueda,
            setReservaSeleccionada
        ]
    );

    const cambiarFiltroEstado = useCallback(
        (estado) => {
            setFiltroEstado(estado);
            setReservaSeleccionada(null);
        },
        [
            setFiltroEstado,
            setReservaSeleccionada
        ]
    );

    const limpiarFiltros = useCallback(
        () => {
            setBusqueda("");
            setFiltroEstado("todas");
            setReservaSeleccionada(null);
        },
        [
            setBusqueda,
            setFiltroEstado,
            setReservaSeleccionada
        ]
    );

    const reservasDia =
        reservas.filter(
            reserva =>
                reserva.fecha ===
                fechaSeleccionada
        );

    const reservasMostradas = useMemo(() => {
        const texto =
            busqueda
                .trim()
                .toLowerCase();

        const listaBase =
            texto !== ""
                ? reservas
                : reservasDia;

        return listaBase.filter(
            (reserva) => {
                const coincideEstado =
                    filtroEstado === "todas" ||
                    reserva.estado ===
                        filtroEstado;

                if (!coincideEstado) {
                    return false;
                }

                if (texto === "") {
                    return true;
                }

                const codigo =
                    String(
                        reserva.codigo || ""
                    ).toLowerCase();

                const nombre =
                    String(
                        reserva.nombre || ""
                    ).toLowerCase();

                const dni =
                    String(
                        reserva.dni || ""
                    ).toLowerCase();

                return (
                    codigo.includes(texto) ||
                    nombre.includes(texto) ||
                    dni.includes(texto)
                );
            }
        );
    }, [
        reservas,
        reservasDia,
        busqueda,
        filtroEstado
    ]);

    const mesMostrado =
        mesActual.getMonth();

    const anioMostrado =
        mesActual.getFullYear();

    const reservasMes =
        reservas.filter(reserva => {

            const [
                anioReserva,
                mesReserva
            ] = reserva.fecha
                .split("-")
                .map(Number);

            return (
                anioReserva === anioMostrado &&
                mesReserva - 1 === mesMostrado
            );

        });

    const pendientes =
        reservasMes.filter(
            reserva =>
                reserva.estado ===
                "pendiente"
        ).length;

    const cumplidas =
        reservasMes.filter(
            reserva =>
                reserva.estado ===
                "cumplida"
        ).length;

    const canceladas =
        reservasMes.filter(
            reserva =>
                reserva.estado ===
                "cancelada"
        ).length;

    const cerrarSesion = () => {

        cerrarSesionAdmin();

        navigate(
            "/admin/login"
        );

    };
    const abrirFormulario = () => {

        setMostrarFormulario(true);

    };

    const cerrarFormulario = () => {
        setMostrarFormulario(false);
        setReservaSeleccionada(null);
    };

    const reservaCreada = () => {
        setMostrarFormulario(false);
        setReservaSeleccionada(null);
    };

    const marcarCumplida = () => {

        if (!reservaSeleccionada) {
            return;
        }

        if (
            reservaSeleccionada.estado !==
            "pendiente"
        ) {
            return;
        }

        cambiarEstado(
            reservaSeleccionada.id,
            "cumplida"
        );
        setReservaSeleccionada(null);
    };

    const abrirEdicion = () => {

        if (
            !reservaSeleccionada
        ) {
            return;
        }

        setMostrarEdicion(true);

    };

    const cerrarEdicion = () => {

        setMostrarEdicion(false);

        setReservaSeleccionada(
            null
        );

    };

    const reservaActualizada = (
        reserva
    ) => {
        setMostrarEdicion(false);
        setFechaSeleccionada(
            reserva.fecha
        );

        const [
            anio,
            mes
        ] = reserva.fecha
            .split("-")
            .map(Number);

        setMesActual(
            new Date(
                anio,
                mes - 1,
                1
            )
        );

        setReservaSeleccionada(
            null
        );

    };

    const cancelarReserva = () => {

        if (!reservaSeleccionada) {
            return;
        }

        if (
            reservaSeleccionada.estado !==
            "pendiente"
        ) {
            return;
        }

        const confirmar =
            window.confirm(
                `¿Desea cancelar la reserva ${reservaSeleccionada.codigo}?`
            );

        if (!confirmar) {
            return;
        }

        cambiarEstado(
            reservaSeleccionada.id,
            "cancelada"
        );
        setReservaSeleccionada(null);
    };

    const confirmarEliminacion = () => {
        if (!reservaSeleccionada) {
            return;
        }

        const confirmar =
            window.confirm(
                `¿Desea eliminar definitivamente la reserva ${reservaSeleccionada.codigo}? Esta acción no se puede deshacer.`
            );

        if (!confirmar) {
            return;
        }

        borrarReserva(
            reservaSeleccionada.id
        );

        setReservaSeleccionada(null);
    };

    const puedeModificar =
        reservaSeleccionada &&
        reservaSeleccionada.estado ===
            "pendiente";

    const [
        mostrarEdicion,
        setMostrarEdicion
    ] = useState(false);

    return (

        <>

            <main className="main-content">

                <div className="container py-4">

                    <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">

                        <h1 className="section-title m-0">
                            Dashboard Administrativo
                        </h1>

                        <div className="d-flex flex-wrap gap-2">
                            <button
                                type="button"
                                className="btn btn-outline-success"
                                onClick={() =>
                                    navigate(
                                        "/estadisticas"
                                    )
                                }
                            >
                                Ver estadísticas
                            </button>

                            <button
                                type="button"
                                className="btn btn-outline-danger"
                                onClick={cerrarSesion}
                            >
                                Cerrar sesión
                            </button>
                        </div>

                    </div>

                    <ReservationFilters
                        busqueda={busqueda}
                        filtroEstado={filtroEstado}
                        onBusquedaChange={cambiarBusqueda}
                        onFiltroChange={cambiarFiltroEstado}
                        onLimpiar={limpiarFiltros}
                    />

                    <div className="row g-4">

                        <div className="col-12 col-lg-8">

                            <AdminCalendar
                                reservas={reservas}
                                fechaSeleccionada={
                                    fechaSeleccionada
                                }
                                setFechaSeleccionada={
                                    seleccionarFecha
                                }
                                mesActual={mesActual}
                                setMesActual={
                                    setMesActual
                                }
                            />

                        </div>

                        <div className="col-12 col-lg-4">

                            <MonthlySummary
                                pendientes={pendientes}
                                cumplidas={cumplidas}
                                canceladas={canceladas}
                            />

                        </div>

                    </div>

                    <div className="card card-custom mt-4">

                        <div className="card-body">

                            <h4 className="section-title mb-3">
                                {
                                    busqueda.trim() !== ""
                                        ? "Resultados de búsqueda"
                                        : `Reservas del día ${fechaSeleccionada}`
                                }
                            </h4>

                            <p className="text-muted">

                                Seleccione una reserva para habilitar
                                las acciones administrativas.

                            </p>

                            <ReservationList
                                reservas={reservasMostradas}
                                reservaSeleccionada={
                                    reservaSeleccionada
                                }
                                setReservaSeleccionada={
                                    setReservaSeleccionada
                                }
                            />

                            {
                                reservaSeleccionada && (

                                    <div className="alert alert-reserva mt-3">

                                        Reserva seleccionada:

                                        {" "}

                                        <strong>
                                            {
                                                reservaSeleccionada.codigo
                                            }
                                        </strong>

                                        {" · "}

                                        Estado:

                                        {" "}

                                        <strong>
                                            {
                                                reservaSeleccionada.estado
                                            }
                                        </strong>

                                    </div>

                                )
                            }

                            <div className="d-flex flex-wrap gap-2 mt-4">

                                <button
                                    type="button"
                                    className="btn btn-custom"
                                    onClick={
                                        abrirFormulario
                                    }
                                >
                                    Crear Reserva
                                </button>

                                <button
                                    type="button"
                                    className="btn btn-primary"
                                    disabled={
                                        !puedeModificar
                                    }
                                    onClick={abrirEdicion}
                                >
                                    Editar
                                </button>

                                <button
                                    type="button"
                                    className="btn btn-success"
                                    disabled={
                                        !puedeModificar
                                    }
                                    onClick={
                                        marcarCumplida
                                    }
                                >
                                    Marcar Cumplida
                                </button>

                                <button
                                    type="button"
                                    className="btn btn-danger"
                                    disabled={
                                        !puedeModificar
                                    }
                                    onClick={
                                        cancelarReserva
                                    }
                                >
                                    Cancelar
                                </button>

                                <button
                                    type="button"
                                    className="btn btn-outline-danger"
                                    disabled={
                                        !reservaSeleccionada
                                    }
                                    onClick={
                                        confirmarEliminacion
                                    }
                                >
                                    Eliminar
                                </button>

                            </div>

                        </div>

                    </div>

                </div>

            </main>

            <AdminReservationModal
                visible={mostrarFormulario}
                fechaSeleccionada={fechaSeleccionada}
                onClose={cerrarFormulario}
                onReservaCreada={reservaCreada}
            />

            <EditReservationModal
                visible={mostrarEdicion}
                reserva={reservaSeleccionada}
                onClose={cerrarEdicion}
                onReservaActualizada={reservaActualizada}
            />

        </>

    );

}

export default DashboardPage;