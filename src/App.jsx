import { useState } from 'react';
import './App.css';
import FormularioPuntos from './components/FormularioPuntos.jsx';
import ResultadoCalculos from './components/ResultadoCalculos.jsx';

function App() {
  const [datos, setDatos] = useState({
    x1: '',
    y1: '',
    x2: '',
    y2: ''
  });

  return (
    <main className="contenedor">
      <section className="encabezado">
        <h1>Calculadora de Puntos Cartesianos</h1>
        <p>
          Aplicación organizada por componentes para calcular operaciones entre dos puntos del plano cartesiano.
        </p>
      </section>

      <FormularioPuntos datos={datos} actualizarDatos={setDatos} />
      <ResultadoCalculos datos={datos} />
    </main>
  );
}

export default App;
