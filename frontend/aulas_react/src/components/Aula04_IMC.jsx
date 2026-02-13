const Aula04_IMC = ({nome, peso,altura}) =>{
    // let nome = "Ricardo";
    // let peso = 105;
    // let altura = 1.75
    let imc = (peso / (altura * altura)).toFixed(2);

    return(
        <div>
            <h3>Calculadora de IMC</h3>
            <p>Ola: {nome}</p>
            <p>Peso: {peso} kg</p>
            <p>Altura: {altura} cm</p>
            <p>IMC: {imc} kg/m²</p>
        </div>
    )
}

export default Aula04_IMC;