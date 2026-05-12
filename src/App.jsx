import Button from "./assets/components/Button/Button";
import Card from "./assets/components/Card/Card";

function App(){
  let nome = "Guilherme";
  let email = "guilherme@naoaguentomais.com"

  let alunos = ["Breno","Breno","Breno","Breno","Breno","Breno","Breno"]
  let contatos = [
    {nome: "Breno", idade: 17},
    {nome: "Breno", idade: 17},
    {nome: "Breno", idade: 17},
    {nome: "Breno", idade: 17},
    {nome: "Breno", idade: 17},
    {nome: "Breno", idade: 17},
    {nome: "Breno", idade: 17},
    {nome: "Breno", idade: 17},
    {nome: "Breno", idade: 17},
    {nome: "Breno", idade: 17},
  ]

  return (
    <div>
      <h1 style={{backgroundColor: 'blue', padding: '20px', color: 'beige', fontWeight: 'bold'}}>
        Meu primeiro programa usando React
      </h1>
      <h2>Hello World!</h2>
      <p>Usuário Logado: {nome} - Email: {email} </p>

      <h3>Lista de Alunos</h3>
      <p>{alunos.map((alunos) => (<p>{alunos}</p>))}</p>

      <h3>Lista de Contatos</h3>
      <div>{contatos.map((contato) => (<div>Nome: {contato.nome} - Idade: {contato.idade}</div>))}</div>

      <Button titulo="Entrar" mensagem="Entrando"/>
      <Button titulo="Sair" mensagem="Saindo"/>
      <Button titulo="Limpar" mensagem="Limpando"/>

      <div className="cards">
        <Card titulo="Titulo 1" descricao="Descrição 1"/>
        <Card titulo="Titulo 2" descricao="Descrição 2"/>
        <Card titulo="Titulo 3" descricao="Descrição 3"/>
      </div>

    </div>
  )
}

export default App