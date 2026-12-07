import { useContext } from "react";
import ReservationContext from "../context/ReservationContext";

function useReservations() {
    const contexto = useContext(
        ReservationContext
    );

    if (!contexto) {
        throw new Error(
            "useReservations debe utilizarse dentro de ReservationProvider."
        );
    }

    return contexto;
}

export default useReservations;