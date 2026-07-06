function ResultadoCalculos({ datos }) {
  const { x1, y1, x2, y2 } = datos;

  if (x1 === '' || y1 === '' || x2 === '' || y2 === '') {
    return (
      <section className="tarjeta resultados">
        <h2>Resultados</h2>
        <p>Ingrese todas las coordenadas para visualizar los cálculos.</p>
      </section>
    );
  }

  const puntoX1 = parseFloat(x1);
  const puntoY1 = parseFloat(y1);
  const puntoX2 = parseFloat(x2);
  const puntoY2 = parseFloat(y2);

  const distancia = Math.sqrt(
    Math.pow(puntoX2 - puntoX1, 2) + Math.pow(puntoY2 - puntoY1, 2)
  );

  const puntoIntermedioX = (puntoX1 + puntoX2) / 2;
  const puntoIntermedioY = (puntoY1 + puntoY2) / 2;

  const pendiente =
    puntoX2 - puntoX1 === 0
      ? 'Indefinida'
      : ((puntoY2 - puntoY1) / (puntoX2 - puntoX1)).toFixed(2);

  return (
    <section className="tarjeta resultados">
      <h2>Resultados</h2>
      <p>
        <strong>Distancia entre los dos puntos:</strong> {distancia.toFixed(2)}
      </p>
      <p>
        <strong>Punto intermedio:</strong> ({puntoIntermedioX.toFixed(2)}, {puntoIntermedioY.toFixed(2)})
      </p>
      <p>
        <strong>Pendiente de la recta:</strong> {pendiente}
      </p>
    </section>
  );
}

export default ResultadoCalculos;
