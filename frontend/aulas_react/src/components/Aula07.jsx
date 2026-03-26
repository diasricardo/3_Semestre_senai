import {estilos} from '../style/Estilos'
import Aula07_Multicomponentes, {MeuComponenteNomeado, MeuComponenteNomeado2} from './Aula07_Multicomponentes'
import Aula07_Perfil from './Aula07_Perfil'


const Aula07 = () => {
    return(
        <div style={estilos.cardAula}>
            <h2>Aula 07</h2>
            <h3>Compreendendo</h3>
            <hr />
            <Aula07_Multicomponentes />
            <MeuComponenteNomeado />
            <MeuComponenteNomeado2/>
            <hr />

            <Aula07_Perfil foto="https://www.shutterstock.com/image-vector/lebron-james-head-american-professional-260nw-1372975922.jpg" nome="Lebrão" />
        </div>
    )
}

export default Aula07