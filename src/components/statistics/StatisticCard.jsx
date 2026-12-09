import {memo} from "react";

function StatisticCard({
    titulo,
    valor,
    descripcion,
    claseValor = "text-success"
}) {
    return (
        <div className="card card-custom h-100">
            <div className="card-body text-center">
                <h6 className="text-muted">
                    {titulo}
                </h6>

                <h2
                    className={
                        `mb-2 ${claseValor}`
                    }
                >
                    {valor}
                </h2>

                <small className="text-muted">
                    {descripcion}
                </small>
            </div>
        </div>
    );
}

export default memo(
    StatisticCard
);