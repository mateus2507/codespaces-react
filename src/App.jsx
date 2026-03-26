export default  function PaginaSemantica() {
  return (
    <div>
      <header>
        <h1>Meu Site</h1>
        <p>Exemplo de tags semanticas com Rasct</p>
      </header>

      <nav>
        <a href="#">Inicio</a> | <a href="#">Sobre</a> | <a href="#">contato</a>
      </nav>

      <main>
        <section>
          <h2>Seção principal</h2>
          <p>Aqui fica o conteúdo principal.</p>
        </section>

        <article>
          <h2>notícia</h2>
          <p>Este artigo mostra um conteúdo idependente.</p>  
        </article>

        <aside>
          <h3>informacão extra</h3>
          <p>Esse espaço pode mostrar aviso ou links auxiiares.</p>
        </aside>
      </main>
      <footer>
        <p>Rodapé da página.</p>
      </footer>
    </div>
  )
}