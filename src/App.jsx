import Header from './components/Header/Header.jsx';
import Footer from './components/Footer/Footer.jsx';
import Card from './components/Card/Card.jsx';
import Lista from './components/Lista/Lista.jsx';

export default function App() {
  const conceitos = ['Sintaxe JSX', 'Componentes funcionais', 'Props', 'Fragments', 'Listas com map e key'];

  return (
    <>
      <Header titulo="Minha primeira aplicação React" />
      <main className="container conteudo">
        <section aria-labelledby="fundamentos">
          <h2 id="fundamentos">Fundamentos do React</h2>
          <div className="cards">
            <Card titulo="JSX" descricao="Sintaxe que permite descrever a interface dentro do JavaScript." />
            <Card titulo="Componentes" descricao="Partes independentes da interface que podem ser reutilizadas." />
            <Card titulo="Props" descricao="Dados enviados de um componente pai para um componente filho." />
          </div>
        </section>
        <section className="painel" aria-labelledby="aprendizado">
          <h2 id="aprendizado">O que estou aprendendo</h2>
          <Lista itens={conceitos} />
        </section>
      </main>
      <Footer texto="Desenvolvimento Web — Rafael Tajra" />
    </>
  );
}
