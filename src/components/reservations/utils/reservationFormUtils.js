export function crearClimaPrevisto(
    clima,
    climaAnterior = null
) {
    if (!clima) {
        return climaAnterior;
    }

    return {
        descripcion:
            clima.descripcion,

        temperaturaMaxima:
            clima.temperaturaMaxima,

        temperaturaMinima:
            clima.temperaturaMinima,

        probabilidadPrecipitacion:
            clima.probabilidadPrecipitacion
    };
}
