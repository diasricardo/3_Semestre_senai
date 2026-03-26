import { useEffect, useState } from "react"
import { estilos } from "../style/Estilos"
import Aula12_CEP from "./Aula12_CEP"


const Aula12 = () => {
    const [imagem, setImagem] = useState("")

    const buscaDados = async () => {
        try {
            // const resposta = await fetch('http://localhost:3000/usuarios')
            const resposta = await fetch('https://dog.ceo/api/breeds/image/random')
            const dados = await resposta.json()
            console.log(dados);
            setImagem(dados.message)
        }
        catch (error) {
            console.error("Erro ao buscar dados", error);
        }
    }

    useEffect(() =>{
        buscaDados();
    }, [])
    
    return (
        <div style={estilos.cardAula}>
            <h2>Aula12 = Consumo de API</h2>
            <h3>Aprendendo a usar api em react</h3>

            <div>
                <p>Imagem DOG</p>
                <img src={imagem} alt="" width={300} />
                <button onClick={buscaDados}>Exibir Imagem</button>
            </div>
            
            <Aula12_CEP />

        </div>
    )
}

export default Aula12