const API_URL =
    "https://api.open-meteo.com/v1/forecast";

const UBICACION_RESTAURANTE = {
    nombre: "Lima",
    latitud: -12.0464,
    longitud: -77.0428
};

function traducirCodigoClima(codigo) {
    const descripciones = {
        0: "Cielo despejado",
        1: "Mayormente despejado",
        2: "Parcialmente nublado",
        3: "Nublado",
        45: "Niebla",
        48: "Niebla con escarcha",
        51: "Llovizna ligera",
        53: "Llovizna moderada",
        55: "Llovizna intensa",
        61: "Lluvia ligera",
        63: "Lluvia moderada",
        65: "Lluvia intensa",
        80: "Chubascos ligeros",
        81: "Chubascos moderados",
        82: "Chubascos intensos",
        95: "Tormenta",
        96: "Tormenta con granizo",
        99: "Tormenta fuerte con granizo"
    };

    return (
        descripciones[codigo] ||
        "Condición meteorológica variable"
    );
}

function obtenerIconoClima(codigo) {
    if (codigo === 0) {
        return "☀️";
    }

    if ([1, 2].includes(codigo)) {
        return "🌤️";
    }

    if (codigo === 3) {
        return "☁️";
    }

    if ([45, 48].includes(codigo)) {
        return "🌫️";
    }

    if (
        [
            51,
            53,
            55,
            61,
            63,
            65,
            80,
            81,
            82
        ].includes(codigo)
    ) {
        return "🌧️";
    }

    if ([95, 96, 99].includes(codigo)) {
        return "⛈️";
    }

    return "🌡️";
}

export async function obtenerPronostico(
    fecha,
    signal
) {
    if (!fecha) {
        return null;
    }

    const parametros =
        new URLSearchParams({
            latitude:
                UBICACION_RESTAURANTE
                    .latitud,
            longitude:
                UBICACION_RESTAURANTE
                    .longitud,
            daily: [
                "weather_code",
                "temperature_2m_max",
                "temperature_2m_min",
                "precipitation_probability_max"
            ].join(","),
            timezone: "America/Lima",
            forecast_days: "16"
        });

    const respuesta = await fetch(
        `${API_URL}?${parametros}`,
        { signal }
    );

    if (!respuesta.ok) {
        throw new Error(
            "No fue posible obtener el pronóstico."
        );
    }

    const datos = await respuesta.json();

    const indice =
        datos.daily?.time?.indexOf(fecha);

    if (
        indice === undefined ||
        indice === -1
    ) {
        return null;
    }

    const codigo =
        datos.daily.weather_code[
            indice
        ];

    return {
        fecha,
        ubicacion:
            UBICACION_RESTAURANTE.nombre,
        codigo,
        descripcion:
            traducirCodigoClima(codigo),
        icono:
            obtenerIconoClima(codigo),
        temperaturaMaxima:
            datos.daily
                .temperature_2m_max[
                    indice
                ],
        temperaturaMinima:
            datos.daily
                .temperature_2m_min[
                    indice
                ],
        probabilidadPrecipitacion:
            datos.daily
                .precipitation_probability_max[
                    indice
                ]
    };
}