import "@testing-library/jest-dom";

import {
    TextDecoder,
    TextEncoder
} from "node:util";

import {
    webcrypto
} from "node:crypto";

if (!globalThis.TextEncoder) {
    Object.defineProperty(
        globalThis,
        "TextEncoder",
        {
            value: TextEncoder,
            configurable: true
        }
    );
}

if (!globalThis.TextDecoder) {
    Object.defineProperty(
        globalThis,
        "TextDecoder",
        {
            value: TextDecoder,
            configurable: true
        }
    );
}

if (!globalThis.crypto?.subtle) {
    Object.defineProperty(
        globalThis,
        "crypto",
        {
            value: webcrypto,
            configurable: true
        }
    );
}