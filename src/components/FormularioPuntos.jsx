function FormularioPuntos({ datos, actualizarDatos }) {
  const manejarCambio = (evento) => {
    const { name, value } = evento.target;

    actualizarDatos({
      ...datos,
      [name]: value
    });
  };

  return (
    <section className="tarjeta">
      <h2>Ingreso de coordenadas</h2>
      <p>Ingrese los valores del Punto A y del Punto B.</p>

      <div className="formulario">
        <div className="campo">
          <label htmlFor="x1">x1</label>
          <input
            id="x1"
            name="x1"
            type="number"
            value={datos.x1}
            onChange={manejarCambio}
            placeholder="Ejemplo: 2"
          />
        </div>

        <div className="campo">
          <label htmlFor="y1">y1</label>
          <input
            id="y1"
            name="y1"
            type="number"
            value={datos.y1}
            onChange={manejarCambio}
            placeholder="Ejemplo: 3"
          />
        </div>

        <div className="campo">
          <label htmlFor="x2">x2</label>
          <input
            id="x2"
            name="x2"
            type="number"
            value={datos.x2}
            onChange={manejarCambio}
            placeholder="Ejemplo: 6"
          />
        </div>

        <div className="campo">
          <label htmlFor="y2">y2</label>
          <input
            id="y2"
            name="y2"
            type="number"
            value={datos.y2}
            onChange={manejarCambio}
            placeholder="Ejemplo: 7"
          />
        </div>
      </div>
    </section>
  );
}

export default FormularioPuntos;
