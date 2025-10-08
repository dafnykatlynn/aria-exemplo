import React from "react";
import "./App.css";

function App() {
  return (
    <div>
      {/* Cabeçalho com elementos semânticos */}
      <header role="banner">
        <h1>PontoCar BR</h1>
        <p>Peças e acessórios automotivos </p>
      </header>

      {/* Navegação principal com aria-label */}
      <nav aria-label="Menu de Navegação">
        <ul>
          <li><a href="#produtos">Produtos</a></li>
          <li><a href="#contato">Contato</a></li>
        </ul>
      </nav>

      {/* Conteúdo principal */}
      <main id="produtos" role="main">
        <h2>Nossos Produtos</h2>

        {/* Produto 1 */}
        <section aria-labelledby="oleo-titulo">
          <h3 id="oleo-titulo">Óleo de Motor</h3>
          <img
            src="https://www.duchaolubrificantes.com.br/image/cache/data/eftr/Img_ftr_rp_215701-580x580.JPG?version=20250930152900"
            alt="Garrafa de óleo de motor sintético para carros"
            width="200"
          />
          <p>Lubrificante sintético de alta performance para motores modernos.</p>
          <button aria-label="Adicionar óleo de motor ao carrinho">
            Comprar
          </button>
        </section>

        {/* Produto 2 */}
        <section aria-labelledby="pneus-titulo">
          <h3 id="pneus-titulo">Pneus Esportivos</h3>
          <img
            src="https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQx7POruuCQj1ilcSnW6MnA2BonXfKXA2VjVY3obP_r02BchyKxjF_xxHLlyjHWood4mu7lRhGe7VX3SKBDxHJ7WpWyccwGHOsyoZYu33CrF_Z6k0nuhRn-QQ"
            alt="Pneu esportivo preto com aro de liga leve"
            width="200"
          />
          <p>Maior aderência e durabilidade para carros de passeio e esportivos.</p>
          <button aria-label="Adicionar pneu esportivo ao carrinho">
            Comprar
          </button>
        </section>

        {/* Produto 3 */}
        <section aria-labelledby="limpador-titulo">
          <h3 id="limpador-titulo">Limpador Automotivo</h3>
          <img
            src="https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQJpWf00JlNrSl_ZYcliM8HHiVWMh_R1IY6O6sXh62Nieo2AyQZAfONfiShdKzsGa_iGzeLsdMKRJEyqid0bXN2Z5_zzXRfvUYrqm0-qOEIoxT7Nhy6XMKJkaqvPCBQKQ&usqp=CAc"
            alt="kit limpador multiuso automotivo"
            width="200"
          />
          <p>Produto de limpeza automotiva com brilho intenso e proteção contra poeira.</p>
          <button aria-label="Adicionar kit limpador automotivo ao carrinho">
            Comprar
          </button>
        </section>
      </main>

      {/* Seção de contato com formulário acessível */}
      <center>
        <section id="contato" aria-labelledby="contato-titulo">
          <h2 id="contato-titulo">Fale Conosco</h2>
          <form>
            <label htmlFor="nome">Nome:</label>
            <input id="nome" name="nome" type="text" required />

            <label htmlFor="email">E-mail:</label>
            <input id="email" name="email" type="email" required />

            <label htmlFor="mensagem">Mensagem:</label>
            <textarea id="mensagem" name="mensagem" rows="4"></textarea>

            <button type="submit" aria-label="Enviar formulário de contato">
              Enviar
            </button>
          </form>
        </section>
      </center>

      {/* Rodapé com informações de acessibilidade */}
      <footer role="contentinfo">
        <p>&copy; 2025 Auto Center Brasil. Todos os direitos reservados.</p>
        
      </footer>
    </div>
  );
}

export default App;
