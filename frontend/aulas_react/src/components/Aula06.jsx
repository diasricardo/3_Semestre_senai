import { useState } from "react";

const Aula06 = () =>{
    //Declarandp uma variavel de estado
    const [nome, setNome] = useState("");
    const [cidade, setCidade] = useState("");
    const [telefone, setTelefone] = useState("");
    const [visivel, setVisivel] = useState(false);

    function botaoLimpar(){
        setNome("")
        setCidade("")
        setTelefone("")
    }

    return(
        <div>
            <h2>Aula - Estado</h2>
            <h3>O hook useState adiciona estado a componentes funcionais</h3>
            <input type="text" onChange={(event) => setNome(event.target.value)} value={nome} />
            <input type="text" onChange={(event) => setCidade(event.target.value)} value={cidade} />
            <input type="text" onChange={(event) => setTelefone(event.target.value)} value={telefone} />
            <p>{nome}</p>
            <p>{cidade}</p>
            <p>{telefone}</p>
            <button onClick={botaoLimpar}>Limpar</button>

            <hr />
            <button onClick={() => setVisivel(!visivel)}>{visivel ? "Ocultar" : "Mostrar Saldo"}</button>
            {visivel == false ? <p>R$ ****,**</p> : <p>R$ 733,10</p>}
        </div>
    )
}

export default Aula06;