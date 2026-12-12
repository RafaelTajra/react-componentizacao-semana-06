# React e Componentização - Semana 06

Projeto desenvolvido como entregável da disciplina de Desenvolvimento Web.

## Objetivo

Compreender a mudança do JavaScript puro para o React, praticando JSX, componentes funcionais, props, Fragments e renderização de listas.

## Tecnologias utilizadas

- React
- Vite (estrutura baseada no template React para JavaScript)
- JavaScript ES6+
- JSX
- CSS3

## Estrutura do projeto

```text
react-componentizacao-semana-06/
├── index.html
├── package.json
├── vite.config.js
├── .gitignore
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    └── components/
        ├── Header/Header.jsx
        ├── Footer/Footer.jsx
        ├── Card/Card.jsx
        └── Lista/Lista.jsx
```

## Parte 1 - Configuração inicial

O projeto utiliza a estrutura mínima do template React do Vite, sem os exemplos e as imagens iniciais. Os componentes foram separados em pastas dentro de `src/components`.

## Parte 2 - Componentes base

- `Header`: recebe um título via props e apresenta o cabeçalho.
- `Footer`: recebe um texto para exibir no rodapé.
- `Card`: recebe título e descrição via props. É reutilizado três vezes com dados diferentes.
- `App`: importa os componentes e organiza a página utilizando um Fragment (`<> </>`), que agrupa elementos sem criar uma div adicional no DOM.

A sintaxe JSX utiliza `className`, nomes de componentes iniciados por letra maiúscula e fechamento de todas as tags.

## Parte 3 - Componente Lista

O componente `Lista` recebe um array de strings através da prop `itens`. O método `.map()` transforma cada string em um elemento `<li>` dentro de uma `<ul>`.

```jsx
<ul>
  {itens.map((item) => (
    <li key={item}>{item}</li>
  ))}
</ul>
```

Os textos do array deste projeto são distintos, por isso podem ser utilizados como chaves únicas e estáveis. Se houvesse itens com textos repetidos, seria necessário utilizar identificadores únicos associados aos dados.

## Parte 4 - Reflexão

### Qual é a diferença entre a abordagem imperativa e a declarativa?

Na abordagem imperativa, utilizada com JavaScript puro e manipulação direta do DOM, definimos passo a passo como a interface deve ser atualizada. Por exemplo, precisamos localizar um elemento com `querySelector()`, criar elementos e modificar manualmente seu conteúdo ou suas classes.

Na abordagem declarativa do React, descrevemos como a interface deve aparecer de acordo com os dados da aplicação. Quando esses dados mudam, o React se encarrega de atualizar a interface. Isso reduz a necessidade de manipular diretamente o DOM e facilita a organização e reutilização do código.

### Por que o Virtual DOM otimiza a performance?

O Virtual DOM é uma representação da interface mantida em memória. Quando ocorre uma atualização, o React compara a nova descrição da interface com a anterior por meio da reconciliação. Em seguida, aplica ao DOM real as alterações necessárias, em vez de recriar toda a página.

Essa estratégia pode evitar alterações desnecessárias no DOM e aproveitar o agrupamento de atualizações. Entretanto, o Virtual DOM não garante que React seja sempre mais rápido que JavaScript puro: o desempenho depende da aplicação e de como o código é implementado.

## Como executar

É necessário ter o Node.js 18 ou superior (recomenda-se Node.js 22) e o npm instalados.

```bash
npm install
npm run dev
```

Abra o endereço exibido pelo Vite no terminal (normalmente `http://localhost:5173`).

Para gerar uma versão de produção:

```bash
npm run build
```

## Autor

Rafael Tajra
