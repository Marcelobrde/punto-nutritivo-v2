import {
    adminEstaAutenticado,
    cerrarSesionAdmin,
    iniciarSesionAdmin,
    validarCredenciales
} from "../services/authService";

describe(
    "authService",
    () => {
        beforeEach(() => {
            sessionStorage.clear();
        });

        test(
            "acepta las credenciales administrativas correctas",
            async () => {
                const resultado =
                    await validarCredenciales(
                        "admin",
                        "12345"
                    );

                expect(resultado).toBe(true);
            }
        );

        test(
            "rechaza un usuario incorrecto",
            async () => {
                const resultado =
                    await validarCredenciales(
                        "administrador",
                        "12345"
                    );

                expect(resultado).toBe(false);
            }
        );

        test(
            "rechaza una contraseña incorrecta",
            async () => {
                const resultado =
                    await validarCredenciales(
                        "admin",
                        "54321"
                    );

                expect(resultado).toBe(false);
            }
        );

        test(
            "ignora espacios accidentales al validar",
            async () => {
                const resultado =
                    await validarCredenciales(
                        "  admin  ",
                        "  12345  "
                    );

                expect(resultado).toBe(true);
            }
        );

        test(
            "inicia y cierra correctamente la sesión administrativa",
            () => {
                expect(
                    adminEstaAutenticado()
                ).toBe(false);

                iniciarSesionAdmin();

                expect(
                    adminEstaAutenticado()
                ).toBe(true);

                cerrarSesionAdmin();

                expect(
                    adminEstaAutenticado()
                ).toBe(false);
            }
        );
    }
);