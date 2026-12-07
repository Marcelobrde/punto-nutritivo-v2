import {
    useEffect,
    useState
} from "react";

import {
    obtenerPronostico
} from "../services/weatherService";

function useWeather(fecha) {
    const [
        clima,
        setClima
    ] = useState(null);

    const [
        cargando,
        setCargando
    ] = useState(false);

    const [
        error,
        setError
    ] = useState("");

    const [
        sinPronostico,
        setSinPronostico
    ] = useState(false);

    useEffect(() => {
        if (!fecha) {
            return;
        }

        const controlador =
            new AbortController();

        async function cargarClima() {
            setCargando(true);
            setError("");
            setSinPronostico(false);

            try {
                const resultado =
                    await obtenerPronostico(
                        fecha,
                        controlador.signal
                    );

                if (!resultado) {
                    setClima(null);
                    setSinPronostico(true);
                    return;
                }

                setClima(resultado);
            } catch (errorPeticion) {
                if (
                    errorPeticion.name ===
                    "AbortError"
                ) {
                    return;
                }

                setClima(null);
                setError(
                    "El pronóstico no está disponible en este momento."
                );
            } finally {
                if (
                    !controlador.signal.aborted
                ) {
                    setCargando(false);
                }
            }
        }

        cargarClima();

        return () => {
            controlador.abort();
        };
    }, [fecha]);

    const climaCorrespondeFecha =
        clima?.fecha === fecha;

    return {
        clima:
            fecha && climaCorrespondeFecha
                ? clima
                : null,

        cargando:
            fecha
                ? cargando
                : false,

        error:
            fecha
                ? error
                : "",

        sinPronostico:
            fecha
                ? sinPronostico
                : false
    };
}

export default useWeather;