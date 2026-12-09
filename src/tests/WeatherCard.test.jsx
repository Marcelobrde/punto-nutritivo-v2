import {
    render,
    screen
} from "@testing-library/react";

import WeatherCard
    from "../components/weather/WeatherCard";

describe(
    "WeatherCard",
    () => {
        test(
            "muestra el estado de carga",
            () => {
                render(
                    <WeatherCard
                        clima={null}
                        cargando
                        error=""
                        sinPronostico={false}
                    />
                );

                expect(
                    screen.getByText(
                        "Consultando pronóstico..."
                    )
                ).toBeInTheDocument();
            }
        );

        test(
            "muestra un mensaje cuando ocurre un error",
            () => {
                render(
                    <WeatherCard
                        clima={null}
                        cargando={false}
                        error="El pronóstico no está disponible."
                        sinPronostico={false}
                    />
                );

                expect(
                    screen.getByRole(
                        "alert"
                    )
                ).toHaveTextContent(
                    "El pronóstico no está disponible."
                );
            }
        );

        test(
            "informa cuando la fecha no tiene pronóstico",
            () => {
                render(
                    <WeatherCard
                        clima={null}
                        cargando={false}
                        error=""
                        sinPronostico
                    />
                );

                expect(
                    screen.getByText(
                        /El pronóstico todavía no está disponible/
                    )
                ).toBeInTheDocument();
            }
        );

        test(
            "muestra correctamente el pronóstico recibido",
            () => {
                const clima = {
                    icono: "☀️",
                    descripcion:
                        "Cielo despejado",
                    ubicacion: "Lima",
                    temperaturaMinima: 18,
                    temperaturaMaxima: 25,
                    probabilidadPrecipitacion: 10
                };

                render(
                    <WeatherCard
                        clima={clima}
                        cargando={false}
                        error=""
                        sinPronostico={false}
                    />
                );

                expect(
                    screen.getByText(
                        "Cielo despejado"
                    )
                ).toBeInTheDocument();

                expect(
                    screen.getByText(
                        /Lima/
                    )
                ).toBeInTheDocument();

                expect(
                    screen.getByText(
                        /Mínima: 18 °C/
                    )
                ).toBeInTheDocument();

                expect(
                    screen.getByText(
                        /Máxima: 25 °C/
                    )
                ).toBeInTheDocument();

                expect(
                    screen.getByText(
                        /Precipitación: 10%/
                    )
                ).toBeInTheDocument();
            }
        );

        test(
            "no renderiza contenido sin fecha ni datos",
            () => {
                const {
                    container
                } = render(
                    <WeatherCard
                        clima={null}
                        cargando={false}
                        error=""
                        sinPronostico={false}
                    />
                );

                expect(
                    container
                ).toBeEmptyDOMElement();
            }
        );
    }
);