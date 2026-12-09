import { useMemo, useState } from "react";
import useReservations from "../../hooks/useReservations";
import ReservationModal from "./ReservationModal";
import {
    obtenerHorariosDisponibles,
    buscarMesaDisponible,
    generarCodigoReserva
} from "../../services/reservationService";
import useWeather from "../../hooks/useWeather";
import {obtenerFechaManana} from "../../utils/dateUtils";
import ReservationAvailability from "./ReservationAvailability";
import ReservationDetailsFields from "./ReservationDetailsFields";

function ReservationForm({
    modoAdmin = false,
    fechaInicial = "",
    onReservaCreada,
    modoEdicion = false,
    reservaInicial = null,
    onReservaActualizada
}) {

    const {
        crearReserva,
        editarReserva
    } = useReservations();

    const fechaMinima =
        obtenerFechaManana();

    const fechaMinimaFormulario =
        modoEdicion &&
        reservaInicial?.fecha &&
        reservaInicial.fecha <
            fechaMinima
            ? reservaInicial.fecha
            : fechaMinima;

    const [formData, setFormData] =
        useState({

            fecha:reservaInicial?.fecha ||fechaInicial,
            personas:reservaInicial?.personas? String(reservaInicial.personas): "",
            hora:reservaInicial?.hora ||"",
            nombre:reservaInicial?.nombre ||"",
            dni:reservaInicial?.dni ||"",
            correo:reservaInicial?.correo ||"",
            telefono:reservaInicial?.telefono ||""

        });

    const {
        clima,
        cargando: cargandoClima,
        error: errorClima,
        sinPronostico
    } = useWeather(
        formData.fecha
    );

    const [
        mostrarModal,
        setMostrarModal
    ] = useState(false);

    const [
        reservaConfirmada,
        setReservaConfirmada
    ] = useState(null);

    const horariosDisponibles = useMemo(() => {
        if (
            !formData.fecha ||
            !formData.personas
        ) {
            return [];
        }

        return obtenerHorariosDisponibles(
            formData.fecha,
            parseInt(
                formData.personas,
                10
            ),
            modoEdicion
                ? reservaInicial?.id
                : null
        );
    }, [
        formData.fecha,
        formData.personas,
        modoEdicion,
        reservaInicial?.id
    ]);

    const handleChange = (e) => {
        const {
            name,
            value
        } = e.target;

        setFormData(prev => {
            const nuevosDatos = {
                ...prev,
                [name]: value
            };

            if (
                name === "fecha" ||
                name === "personas"
            ) {
                if (
                    !nuevosDatos.fecha ||
                    !nuevosDatos.personas
                ) {
                    return {
                        ...nuevosDatos,
                        hora: ""
                    };
                }

                const nuevosHorarios =
                    obtenerHorariosDisponibles(
                        nuevosDatos.fecha,
                        parseInt(
                            nuevosDatos.personas,
                            10
                        ),
                        modoEdicion
                            ? reservaInicial?.id
                            : null
                    );

                if (
                    !nuevosHorarios.includes(
                        nuevosDatos.hora
                    )
                ) {
                    nuevosDatos.hora = "";
                }
            }

            return nuevosDatos;
        });
    };

    const handleSubmit = (e) => {

        e.preventDefault();

        const mesaAsignada =
            buscarMesaDisponible(
                parseInt(
                    formData.personas,
                    10
                ),
                formData.fecha,
                formData.hora,
                modoEdicion?reservaInicial?.id:null
            );

        if (!mesaAsignada) {

            window.alert(
                "No existe disponibilidad para la fecha y horario seleccionados."
            );

            return;

        }

        if (
            modoEdicion &&
            reservaInicial
        ) {

            const reservaActualizada = {

                ...reservaInicial,

                mesaId:
                    mesaAsignada.id,

                fecha:
                    formData.fecha,

                hora:
                    formData.hora,

                personas:
                    parseInt(
                        formData.personas,
                        10
                    ),

                nombre:
                    formData.nombre,

                dni:
                    formData.dni,

                correo:
                    formData.correo,

                telefono:
                    formData.telefono,

                climaPrevisto: clima
                    ? {
                        descripcion:
                            clima.descripcion,
                        temperaturaMaxima:
                            clima.temperaturaMaxima,
                        temperaturaMinima:
                            clima.temperaturaMinima,
                        probabilidadPrecipitacion:
                            clima.probabilidadPrecipitacion
                    }
                    : reservaInicial.climaPrevisto || null,

                fechaActualizacion:
                    new Date()
                        .toISOString()

            };

            editarReserva(
                reservaActualizada
            );

            if (onReservaActualizada) {
                onReservaActualizada(
                    reservaActualizada
                );
            }

            return;

        }

        const codigo =
            generarCodigoReserva();

        const nuevaReserva = {

            id: Date.now(),

            codigo,

            estado: "pendiente",

            fechaCreacion:
                new Date().toISOString(),

            mesaId: mesaAsignada.id,

            fecha: formData.fecha,

            hora: formData.hora,

            personas: parseInt(
                formData.personas,
                10
            ),

            nombre: formData.nombre,

            dni: formData.dni,

            correo: formData.correo,

            telefono: formData.telefono,

            climaPrevisto: clima
                ? {
                    descripcion:
                        clima.descripcion,
                    temperaturaMaxima:
                        clima.temperaturaMaxima,
                    temperaturaMinima:
                        clima.temperaturaMinima,
                    probabilidadPrecipitacion:
                        clima.probabilidadPrecipitacion
                }
                : null
        };

        crearReserva(
            nuevaReserva
        );

        if (modoAdmin) {

            if (onReservaCreada) {

                onReservaCreada(
                    nuevaReserva
                );

            }

            return;

        }

        setReservaConfirmada({
            codigo,
            mesa: mesaAsignada.numero,
            fecha: formData.fecha,
            hora: formData.hora,
            personas: parseInt(
                formData.personas,
                10
            ),
            climaPrevisto: clima
                ? {
                    descripcion:
                        clima.descripcion,
                    temperaturaMaxima:
                        clima.temperaturaMaxima,
                    temperaturaMinima:
                        clima.temperaturaMinima,
                    probabilidadPrecipitacion:
                        clima.probabilidadPrecipitacion
                }
                : null
        });

        setMostrarModal(true);

    };

    const cerrarConfirmacion = () => {

        setMostrarModal(false);

        setFormData({
            fecha: "",
            personas: "",
            hora: "",
            nombre: "",
            dni: "",
            correo: "",
            telefono: ""
        });

        setReservaConfirmada(null);

    };

    return (

        <>

            <div className="row justify-content-center">

                <div className="col-12 col-lg-8">

                    <div className="card card-custom">

                        <div className="card-body p-4">

                            <ReservationAvailability
                                fecha={formData.fecha}
                                personas={formData.personas}
                                horariosDisponibles={
                                    horariosDisponibles
                                }
                            />

                            <form onSubmit={handleSubmit}>

                                <ReservationDetailsFields
                                    formData={formData}
                                    onChange={handleChange}
                                    fechaMinima={
                                        fechaMinimaFormulario
                                    }
                                    modoAdmin={modoAdmin}
                                    modoEdicion={modoEdicion}
                                    horariosDisponibles={
                                        horariosDisponibles
                                    }
                                    clima={clima}
                                    cargandoClima={
                                        cargandoClima
                                    }
                                    errorClima={errorClima}
                                    sinPronostico={
                                        sinPronostico
                                    }
                                />

                                <h5 className="mb-3">
                                    Datos Personales
                                </h5>

                                <div className="mb-3">

                                    <label className="form-label">
                                        Nombre Completo
                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        name="nombre"
                                        value={formData.nombre}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                                <div className="mb-3">

                                    <label className="form-label">
                                        DNI
                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        name="dni"
                                        value={formData.dni}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                                <div className="mb-3">

                                    <label className="form-label">
                                        Correo Electrónico
                                    </label>

                                    <input
                                        type="email"
                                        className="form-control"
                                        name="correo"
                                        value={formData.correo}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                                <div className="mb-4">

                                    <label className="form-label">
                                        Teléfono
                                    </label>

                                    <input
                                        type="tel"
                                        className="form-control"
                                        name="telefono"
                                        value={formData.telefono}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                                <div className="d-grid">

                                    <button
                                        type="submit"
                                        className="btn btn-custom btn-lg"
                                        disabled={
                                            horariosDisponibles.length === 0
                                        }
                                    >
                                        {
                                            modoEdicion? "Guardar cambios":
                                            modoAdmin? "Registrar Reserva": "Reservar Mesa"
                                        }
                                    </button>

                                </div>

                                {
                                    !modoAdmin && (

                                        <small className="d-block text-muted mt-3">

                                            Las reservas tienen una duración de
                                            2 horas. Existe una tolerancia máxima
                                            de 30 minutos para presentarse.
                                            Transcurrido ese periodo la reserva
                                            podrá cancelarse.

                                        </small>

                                    )
                                }

                            </form>

                        </div>

                    </div>

                </div>

            </div>

            {
                !modoAdmin && (

                    <ReservationModal
                        visible={mostrarModal}
                        reserva={reservaConfirmada}
                        onClose={cerrarConfirmacion}
                    />

                )
            }

        </>

    );

}

export default ReservationForm;