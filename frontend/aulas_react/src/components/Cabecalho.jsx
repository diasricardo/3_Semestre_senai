import logoReact from '../assets/react.svg'
import '../style/Cabecalho.css'
const Cabecalho = ({aula}) => {
    return(
        <header className='cabecalho'>
            <img src={logoReact} alt="" />
            <div>
                <h1>SENAI - Desnvolvimento de sistemas</h1>
                <p>Aulas de Front-End - {aula}</p>
            </div>
            <img src="https://mercadocomum.com/wp-content/uploads/2019/08/sesi-e-senai_2.png" alt="" />
        </header>
    )
}

export default Cabecalho