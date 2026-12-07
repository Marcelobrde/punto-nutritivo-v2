import {
    adminData
} from "../data/adminData";

const AUTH_KEY =
    "admin_punto_nutritivo";

async function generarHash(texto) {
    const textoNormalizado =
        texto.trim();

    const datos =
        new TextEncoder().encode(
            textoNormalizado
        );

    const hashBuffer =
        await crypto.subtle.digest(
            "SHA-256",
            datos
        );

    const hashArray =
        Array.from(
            new Uint8Array(hashBuffer)
        );

    return hashArray
        .map(byte =>
            byte
                .toString(16)
                .padStart(2, "0")
        )
        .join("");
}

export async function validarCredenciales(
    usuario,
    contrasena
) {
    const [
        usuarioHash,
        contrasenaHash
    ] = await Promise.all([
        generarHash(usuario),
        generarHash(contrasena)
    ]);

    return (
        usuarioHash ===
            adminData.usuarioHash &&
        contrasenaHash ===
            adminData.contrasenaHash
    );
}

export function iniciarSesionAdmin() {
    sessionStorage.setItem(
        AUTH_KEY,
        "autenticado"
    );
}

export function cerrarSesionAdmin() {
    sessionStorage.removeItem(
        AUTH_KEY
    );
}

export function adminEstaAutenticado() {
    return (
        sessionStorage.getItem(
            AUTH_KEY
        ) === "autenticado"
    );
}