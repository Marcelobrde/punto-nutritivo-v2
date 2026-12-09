import {
    useState
} from "react";

import Navbar from "../components/Navbar";
import ReservationStatusCard from "../components/reservations/ReservationStatusCard";

import useReservations
    from "../hooks/useReservations";

function ReservationStatusPage() {
    const {
        reservas
    } = useReservations();

    const [
        codigo,
        setCodigo
    ] = useState("");

    const [
        reservaEncontrada,
        setReservaEncontrada
    ] = useState(null);

    const [
        busquedaRealizada,
        setBusquedaRealizada
    ] = useState(false);

    const buscarReserva = (e) => {
        e.preventDefault();

        const codigoNormalizado =
            codigo
                .trim()
                .toUpperCase();

        const resultado =
            reservas.find(
                reserva =>
                    String(
                        reserva.codigo || ""
                    ).toUpperCase() ===
                    codigoNormalizado
            ) || null;

        setReservaEncontrada(
            resultado
        );

        setBusquedaRealizada(true);
    };

    const cambiarCodigo = (e) => {
        setCodigo(
            e.target.value.toUpperCase()
        );

        if (busquedaRealizada) {
            setReservaEncontrada(null);
            setBusquedaRealizada(false);
        }
    };

    return (
        <>
            <Navbar />

            <main className="main-content">
                <div className="container py-5">
                    <div className="row justify-content-center">
                        <div className="col-12 col-lg-8">
                            <div className="text-center mb-4">
                                <h1 className="section-title">
                                    Consultar reserva
                                </h1>

                                <p className="text-muted">
                                    Introduzca el código recibido al confirmar su reserva.
                                </p>
                            </div>

                            <div className="card card-custom">
                                <div className="card-body p-4">
                                    <form
                                        onSubmit={
                                            buscarReserva
                                        }
                                    >
                                        <label
                                            className="form-label"
                                            htmlFor="codigoReserva"
                                        >
                                            Código de reserva
                                        </label>

                                        <div className="input-group">
                                            <input
                                                id="codigoReserva"
                                                type="text"
                                                className="form-control"
                                                value={codigo}
                                                onChange={
                                                    cambiarCodigo
                                                }
                                                placeholder="Ejemplo: RES-123456"
                                                autoComplete="off"
                                                required
                                            />

                                            <button
                                                type="submit"
                                                className="btn btn-custom"
                                                disabled={
                                                    codigo.trim() === ""
                                                }
                                            >
                                                Consultar
                                            </button>
                                        </div>
                                    </form>

                                    {
                                        busquedaRealizada &&
                                        !reservaEncontrada && (
                                            <div
                                                className="alert alert-warning mt-4 mb-0"
                                                role="alert"
                                            >
                                                No se encontró una reserva con el código indicado.
                                                Revise el código e inténtelo nuevamente.
                                            </div>
                                        )
                                    }
                                </div>
                            </div>

                            {
                                reservaEncontrada && (
                                    <ReservationStatusCard
                                        reserva={
                                            reservaEncontrada
                                        }
                                    />
                                )
                            }
                        </div>
                    </div>
                </div>
            </main>
        </>
    );
}

export default ReservationStatusPage;