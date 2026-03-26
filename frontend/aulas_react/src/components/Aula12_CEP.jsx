import { useState } from "react"

const Aula12_CEP = () =>{
    const [cep, setCep] = useState("")
    const [endereco, setEndereco] = useState({
        logradouro: "",
        bairro: "",
        localidade: "",
        uf: ""
    });
    
    const buscaCep = async() =>{
        try{
                const resposta  = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
                const cep = await resposta.json();
                setEndereco(cep)
                console.log(endereco)
        }
        catch(error){
        console.error("Erro ao buscar dados", error)
        }
    }
    return(
        <div>
            <h1>Buscar Cep</h1>
            <button onClick={buscaCep}>Buscar</button>
            <input type="text" onChange={(event) => setCep(event.target.value)} value={cep} />
            <p>Endereço: {endereco.logradouro}</p>
            <p>Bairro: {cep} </p>
            <p>Cidade: {cep}</p>
            <p>Estado: {cep}</p>
        </div>
    )
}

export default Aula12_CEP