import { crearClimaPrevisto } from "../components/reservations/utils/reservationFormUtils";

describe(
    "reservationFormUtils",
    () => {
        test(
            "transforma el pronóstico al formato almacenado",
            () => {
                const clima = {
                    descripcion:
                        "Nublado",
                    temperaturaMaxima:
                        28,
                    temperaturaMinima:
                        24,
                    probabilidadPrecipitacion:
                        10,
                    propiedadAdicional:
                        "No debe copiarse"
                };

                expect(
                    crearClimaPrevisto(
                        clima
                    )
                ).toEqual({
                    descripcion:
                        "Nublado",
                    temperaturaMaxima:
                        28,
                    temperaturaMinima:
                        24,
                    probabilidadPrecipitacion:
                        10
                });
            }
        );

        test(
            "devuelve null cuando no existe pronóstico",
            () => {
                expect(
                    crearClimaPrevisto(
                        null
                    )
                ).toBeNull();
            }
        );

        test(
            "conserva el pronóstico anterior durante una edición",
            () => {
                const climaAnterior = {
                    descripcion:
                        "Llovizna ligera",
                    temperaturaMaxima:
                        26,
                    temperaturaMinima:
                        22,
                    probabilidadPrecipitacion:
                        20
                };

                expect(
                    crearClimaPrevisto(
                        null,
                        climaAnterior
                    )
                ).toBe(
                    climaAnterior
                );
            }
        );

        test(
            "reemplaza el pronóstico anterior cuando existe uno nuevo",
            () => {
                const climaAnterior = {
                    descripcion:
                        "Nublado"
                };

                const climaNuevo = {
                    descripcion:
                        "Despejado",
                    temperaturaMaxima:
                        29,
                    temperaturaMinima:
                        23,
                    probabilidadPrecipitacion:
                        0
                };

                expect(
                    crearClimaPrevisto(
                        climaNuevo,
                        climaAnterior
                    )
                ).toEqual({
                    descripcion:
                        "Despejado",
                    temperaturaMaxima:
                        29,
                    temperaturaMinima:
                        23,
                    probabilidadPrecipitacion:
                        0
                });
            }
        );
    }
);
