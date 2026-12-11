// App: el componente de arriba del todo. Aquí empiezas a escribir en el A1.
export default function App() {
  return (
    <main>
      <h1>⚔️ Forja de héroes</h1>
      <p>
        La forja está encendida. Ahora te toca a ti: empieza por el apartado A1
        del enunciado.
      </p>
    </main>
  );
}
export function TarjetaHeroe({ heroe }) {
  return (
    <article className="tarjeta">
      <h3>{heroe.nombre}</h3>
      <p>Clase: {heroe.clase}</p>
      <p>Nivel: {heroe.nivel}</p>
    </article>
  )
}
