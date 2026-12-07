import {
    useCallback,
    useEffect,
    useMemo,
    useState
} from "react";

import ReservationContext from "./ReservationContext";

import {
    obtenerReservas,
    agregarReserva,
    actualizarReserva,
    cambiarEstadoReserva,
    eliminarReserva
} from "../services/storageService";

function ReservationProvider({ children }) {
    const [reservas, setReservas] = useState(
        () => obtenerReservas()
    );

    const recargarReservas = useCallback(() => {
        setReservas(obtenerReservas());
    }, []);

    useEffect(() => {
        const sincronizarEntrePestanas = (evento) => {
            if (
                evento.key ===
                "reservas_punto_nutritivo"
            ) {
                recargarReservas();
            }
        };

        window.addEventListener(
            "storage",
            sincronizarEntrePestanas
        );

        return () => {
            window.removeEventListener(
                "storage",
                sincronizarEntrePestanas
            );
        };
    }, [recargarReservas]);

    const crearReserva = useCallback((reserva) => {
        agregarReserva(reserva);
        setReservas(obtenerReservas());
    }, []);

    const editarReserva = useCallback((reserva) => {
        actualizarReserva(reserva);
        setReservas(obtenerReservas());
    }, []);

    const cambiarEstado = useCallback(
        (id, nuevoEstado) => {
            cambiarEstadoReserva(
                id,
                nuevoEstado
            );

            setReservas(obtenerReservas());
        },
        []
    );

    const borrarReserva = useCallback((id) => {
        eliminarReserva(id);
        setReservas(obtenerReservas());
    }, []);

    const valorContexto = useMemo(
        () => ({
            reservas,
            crearReserva,
            editarReserva,
            cambiarEstado,
            borrarReserva,
            recargarReservas
        }),
        [
            reservas,
            crearReserva,
            editarReserva,
            cambiarEstado,
            borrarReserva,
            recargarReservas
        ]
    );

    return (
        <ReservationContext.Provider
            value={valorContexto}
        >
            {children}
        </ReservationContext.Provider>
    );
}

export default ReservationProvider;