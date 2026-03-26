import { useState } from 'react'
import { estilos } from './GameEstilos'

const Game = () => {
    const [numeroSecreto, setNumeroSecreto] = useState(sortearNumero());
    const [chute, setChute] = useState('');
    const [mensagem, setMensagem] = useState('Advinhe um numero entre 1 e 100');
    const [tentativas, setTentativas] = useState(1);
    const [jogoFinalizado, setJogoFinalizado] = useState(false);

    function sortearNumero() {
        return Math.floor(Math.random() * 100) + 1
    }

    function botaoChutar() {
        if (chute == numeroSecreto) {
            setMensagem(`Acertou, tentativas ${tentativas}`)
            setJogoFinalizado(true)
        }
        else if (chute < numeroSecreto) {
            setMensagem('Chute um numero mais alto!');
            setChute('')
            setTentativas(tentativas + 1)
        }
        else {
            setMensagem('Chute um numeto menor')
            setChute('')
            setTentativas(tentativas + 1)
            }
    }

return (
    <section style={estilos.container}>
        <div style={estilos.conteudo}>
            <div style={estilos.informacoes}>
                <div style={estilos.texto}>
                    <h1 style={estilos.h1}>Jogo do Número Secreto</h1>
                    <p style={estilos.mensagem}>{mensagem} {numeroSecreto}</p>

                </div>
                <input type="number" onChange={(event) => setChute(event.target.value)} value={chute} style={estilos.chute} name="" id="" />
                <div style={estilos.botoes}>
                    <button style={estilos.botao} onClick={botaoChutar()}>Chutar</button>
                    <button style={estilos.botao}>Novo Jogo</button>
                </div>
            </div>
            <img src="./img/ia/png" style={estilos.imagem} alt="" />
        </div>
    </section>
)
}

export default Game

