import { formatearFechaLocal } from "../utils/dateUtils";

describe(
    "dateUtils",
    () => {
        test(
            "formatea una fecha utilizando sus valores locales",
            () => {
                const fecha =
                    new Date(
                        2026,
                        11,
                        9,
                        23,
                        20
                    );

                expect(
                    formatearFechaLocal(
                        fecha
                    )
                ).toBe(
                    "2026-12-09"
                );
            }
        );

        test(
            "añade ceros al mes y al día",
            () => {
                const fecha =
                    new Date(
                        2026,
                        0,
                        5
                    );

                expect(
                    formatearFechaLocal(
                        fecha
                    )
                ).toBe(
                    "2026-01-05"
                );
            }
        );
    }
);
