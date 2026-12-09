function CustomerFields({
    formData,
    onChange
}) {
    return (
        <>
            <h5 className="mb-3">
                Datos Personales
            </h5>

            <div className="mb-3">
                <label className="form-label">
                    Nombre Completo
                </label>

                <input
                    type="text"
                    className="form-control"
                    name="nombre"
                    value={formData.nombre}
                    onChange={onChange}
                    required
                />
            </div>

            <div className="mb-3">
                <label className="form-label">
                    DNI
                </label>

                <input
                    type="text"
                    className="form-control"
                    name="dni"
                    value={formData.dni}
                    onChange={onChange}
                    required
                />
            </div>

            <div className="mb-3">
                <label className="form-label">
                    Correo Electrónico
                </label>

                <input
                    type="email"
                    className="form-control"
                    name="correo"
                    value={formData.correo}
                    onChange={onChange}
                    required
                />
            </div>

            <div className="mb-4">
                <label className="form-label">
                    Teléfono
                </label>

                <input
                    type="tel"
                    className="form-control"
                    name="telefono"
                    value={formData.telefono}
                    onChange={onChange}
                    required
                />
            </div>
        </>
    );
}

export default CustomerFields;
