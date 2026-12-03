import { useState } from 'react'

export default function App(){
const [usuario, setUsuario] = useState("");
const [nome, setNome] = useState("");
const [email, setEmail] = useState("");
const [idade, setIdade] = useState("");

const [user, userSet] = useState({
  nome:"",
  email:"",
  idade:""
})

function cadastrar(event){
  event.preventDefault();
  // console.log({nome, email, idade})
if(idade < 18 ){
  alert("Menor de idade não pode efetuar o cadastro");
  return;
}


  userSet({
    nome: nome,
    email: email,
    idade: idade
  })

}


  return (
    <>
    <div>
      <button onClick={() => setUsuario("Rafael Morales") }>Acessar</button>
      <br /><br />

      {usuario && <h1>Olá, seja bem vindo <em>{usuario}</em></h1>}

      <form onSubmit={cadastrar}>

{/*----------------------------------------------------------------------- */}
      <label>Nome completo:</label> 
      <input 
      value={nome}
      onChange={(event) => setNome(event.target.value)}
      type="text"
      placeholder='Digite nome completo:'/>

      <br />

{/*----------------------------------------------------------------------- */}
      <label>Email:</label> 
      <input 
      value={email}
      onChange={(event) => setEmail(event.target.value)}
      type="text"
      placeholder='Digite email:' />

      <br />

{/*----------------------------------------------------------------------- */}      
      <label>Idade:</label> 
      <input
      value={idade}
      onChange={(event) => setIdade(event.target.value)}
      type="text" 
      placeholder='Digite sua idade:' />
{/*----------------------------------------------------------------------- */}

      <br /><br />
      <button type="submit">Cadastrar</button>
{/*----------------------------------------------------------------------- */}

      </form>

<hr />

{user.nome  && (
<section>
    <h2>Usuário Cadastrado</h2>
    <ul>
      <li><strong>Nome:</strong> {user.nome}</li>
      <li><strong>E-mail:</strong> {user.email}</li>
      <li><strong>Idade:</strong> {user.idade} anos</li>
    </ul>
  </section>
)}

  <p>Preencha os campos acima para cadastrar um usuário.</p>

<hr />


    
    </div>
    </>
  )
}
