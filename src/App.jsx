import { useState, useEffect } from "react";

export default function App() {
  const [mostrar, setMostrar] = useState(false);

  function buscar(formData) {
    const busca = formData.get("busca");

    alert("Você está procurando por:" + busca);
  }

  return (
    <>
      <div>
        <h1>Olá, bem-vindo</h1>

        <form action={buscar}>
          {/*----------------------------------------------------------------------- */}
          <label>Procurando algo:</label>
          <input
            name="busca"
            type="text"
            placeholder="Digite o que está buscando:"
          />

          <br />

          <br />
          <br />
          <button type="submit">Buscar</button>
          {/*----------------------------------------------------------------------- */}
        </form>

        <hr />
        <br />

        <h1>Lista de Compras</h1>
        <button onClick={() => setMostrar(!mostrar)}>Mostrar / Esconder Lista</button>
        {mostrar && <ListaCompras />}
      </div>
    </>
  );
}

function ListaCompras() {
const [lista, setLista] = useState(['Pagara a conta de luz'])

  useEffect(() => {
    //...QUANDO O COMPONENTE FOR MONTADO EM TELA VAI CHAMAR ISSO..
    console.log("Componente lista de compras montado");


    return()=> {
      console.log("Componente lista de compras desmontado")
    }
    
  }, [lista]);

  function adicionarItem(formData){
    const item = formData.get('item');
    setLista([...lista, item])
    console.log("Item adicionado")

  }

  return (
    <div>
      <h1>Segue o Sujeito programador no Instagram</h1>

      <form action={adicionarItem}>
        <input name="item" type="text" placeholder="Digite o item da lista" />

        <button type="submit">Adicionar</button>

      </form>
    </div>
  );
}
