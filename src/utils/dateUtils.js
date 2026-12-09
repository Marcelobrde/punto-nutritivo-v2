export function formatearFechaLocal(
    fecha
) {
    const anio =
        fecha.getFullYear();

    const mes = String(
        fecha.getMonth() + 1
    ).padStart(
        2,
        "0"
    );

    const dia = String(
        fecha.getDate()
    ).padStart(
        2,
        "0"
    );

    return `${anio}-${mes}-${dia}`;
}

export function obtenerFechaManana() {
    const manana = new Date();

    manana.setDate(
        manana.getDate() + 1
    );

    return formatearFechaLocal(
        manana
    );
}
