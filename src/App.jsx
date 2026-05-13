import Button from "./componets/Button/button"
import Card from "./componets/Card/card"
import "./App.css"

function App() {
  let nome = "Breno"

  let email = "breno@example.com"

  let alunos = ["Breno", "Breno", "Breno", "Breno",]

  let contatos = [
    { nome: "Breno", idade: 17 },
    { nome: "Breno", idade: 17 },
    { nome: "Breno", idade: 17 }
  ]


  return (
    <div>
      <h1 style={{ backgroundColor: "blue", padding : '20px', color: "white", fontWeight: "bold" }}>
        Meu primeiro programa usando react</h1>
      <h2 style={{ fontSize: "30px", color: "red" }}>
        Hello World!</h2>
      <p>Usuário Logado: {nome} <br /> E-mail: {email}</p>

      <div>
        <h3 style={{ color: "green" }}>
          Lista de Alunos</h3>
        <p>{alunos.map((aluno) => (<p>{aluno}</p>))}</p>
      </div>

      <div>
        <h3 style={{ color: "green" }}>
          Contatos</h3>
        <p>{contatos.map((contato) => (<p>{contato.nome} - {contato.idade} anos</p>))}</p>
      </div>
      <Button titulo="Entrar" mensagem="Você entrou!" desabilitado={true} />
      <Button titulo="Sair" mensagem="Você saiu!" desabilitado />
      <Button titulo="Limpar" mensagem="Dados limpos!"  />
      <div className="cards">
        <Card titulo="Titulo 1" descricao="Descrição 1" />
        <Card titulo="Titulo 2" descricao="Descrição 2" />
        <Card titulo="Titulo 3" descricao="Descrição 3" />
      </div>

    </div>
  )
}

export default App