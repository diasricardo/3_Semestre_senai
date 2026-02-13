import '../style/Aula03.css'
import { estilos } from "../style/Estilos" 
import Aula03_login from './Aula03_login'
const Aula03 = () => {
    return(
            <div>
                <h2>Aula 03 - Componentes e estilização</h2>
                <h3>Criação de componentes</h3>
                <p>Aprendendo a criar e reutilizar</p>
                <hr />
                <p className='texto'>CSS externo</p>
                <p className='descricao'>A forma mais simples de clássica de estilização</p>
                <hr />
                <p style={{color: 'blue', fontWeight: 'bold'}}>Estilização inline</p>
                <p>Estilos aplicados diretamente nos elementos como objetos</p>

                <hr />
                <p style ={estilos.tituloModulo}>CSS Modules</p>
                <p>Modularizado é a forma mais comum para o mobile</p>
                <hr />

                <Aula03_login />
            </div>
    )
}

export default Aula03