export default function Header({ titulo }) {
  return (
    <header className="header">
      <div className="container">
        <span className="eyebrow">Desenvolvimento Web · Semana 06</span>
        <h1>{titulo}</h1>
        <p>Aprendendo JSX, props e componentes funcionais.</p>
      </div>
    </header>
  );
}
