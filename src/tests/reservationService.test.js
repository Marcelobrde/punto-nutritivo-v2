import {
    buscarMesaDisponible,
    generarCodigoReserva,
    obtenerHorariosDisponibles
} from "../services/reservationService";

describe(
    "reservationService",
    () => {
        beforeEach(() => {
            localStorage.clear();
        });

        test(
            "genera el primer código de reserva",
            () => {
                expect(
                    generarCodigoReserva()
                ).toBe("RES-0001");
            }
        );

        test(
            "asigna una mesa compatible para dos personas",
            () => {
                const mesa =
                    buscarMesaDisponible(
                        2,
                        "2026-12-10",
                        "13:00"
                    );

                expect(mesa).toBeDefined();
                expect(
                    mesa.capacidad
                ).toBe(2);
            }
        );

        test(
            "devuelve los horarios disponibles cuando no existen reservas",
            () => {
                const horarios =
                    obtenerHorariosDisponibles(
                        "2026-12-10",
                        4
                    );

                expect(horarios).toEqual([
                    "13:00",
                    "14:00",
                    "15:00",
                    "16:00",
                    "17:00",
                    "18:00",
                    "19:00"
                ]);
            }
        );

        test(
            "bloquea un horario cuando todas las mesas compatibles están ocupadas",
            () => {
                localStorage.setItem(
                    "reservas_punto_nutritivo",
                    JSON.stringify([
                        {
                            id: 1,
                            mesaId: 1,
                            fecha: "2026-12-10",
                            hora: "13:00",
                            personas: 2,
                            estado: "pendiente"
                        },
                        {
                            id: 2,
                            mesaId: 2,
                            fecha: "2026-12-10",
                            hora: "13:00",
                            personas: 2,
                            estado: "pendiente"
                        }
                    ])
                );

                const horarios =
                    obtenerHorariosDisponibles(
                        "2026-12-10",
                        2
                    );

                expect(
                    horarios
                ).not.toContain("13:00");

                expect(
                    horarios
                ).not.toContain("14:00");

                expect(
                    horarios
                ).toContain("15:00");
            }
        );

        test(
            "mantiene el horario disponible cuando queda una mesa compatible",
            () => {
                localStorage.setItem(
                    "reservas_punto_nutritivo",
                    JSON.stringify([
                        {
                            id: 1,
                            mesaId: 1,
                            fecha: "2026-12-10",
                            hora: "13:00",
                            personas: 2,
                            estado: "pendiente"
                        }
                    ])
                );

                const horarios =
                    obtenerHorariosDisponibles(
                        "2026-12-10",
                        2
                    );

                expect(
                    horarios
                ).toContain("13:00");

                const mesa =
                    buscarMesaDisponible(
                        2,
                        "2026-12-10",
                        "13:00"
                    );

                expect(mesa).toBeDefined();
                expect(mesa.id).toBe(2);
            }
        );

        test(
            "ignora las reservas canceladas al calcular disponibilidad",
            () => {
                localStorage.setItem(
                    "reservas_punto_nutritivo",
                    JSON.stringify([
                        {
                            id: 1,
                            mesaId: 1,
                            fecha: "2026-12-10",
                            hora: "13:00",
                            personas: 2,
                            estado: "cancelada"
                        },
                        {
                            id: 2,
                            mesaId: 2,
                            fecha: "2026-12-10",
                            hora: "13:00",
                            personas: 2,
                            estado: "cancelada"
                        }
                    ])
                );

                const horarios =
                    obtenerHorariosDisponibles(
                        "2026-12-10",
                        2
                    );

                expect(
                    horarios
                ).toContain("13:00");
            }
        );

        test(
            "ignora la propia reserva al editarla",
            () => {
                localStorage.setItem(
                    "reservas_punto_nutritivo",
                    JSON.stringify([
                        {
                            id: 25,
                            mesaId: 1,
                            fecha: "2026-12-10",
                            hora: "13:00",
                            personas: 2,
                            estado: "pendiente"
                        }
                    ])
                );

                const mesa =
                    buscarMesaDisponible(
                        2,
                        "2026-12-10",
                        "13:00",
                        25
                    );

                expect(mesa).toBeDefined();
            }
        );

    }
);