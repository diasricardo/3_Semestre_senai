
const Aula04_Filmes = ({imagem, titulo, genero}) =>{
    return(
        <div>
            <div style={estilos.card}>
                <img style={estilos.imagem} src={imagem} alt="" />
                <h2 style={estilos.titulo}>{titulo}</h2>
                <p style={estilos.genero}>{genero}</p>
                <button style={estilos.botao}>Assistir</button>
            </div>
        </div>
    )
}

const estilos= {
    card:{
        display: 'flex',
        flexDirection: 'column',
        width: 300,
        border: '2px solid rgba(85,84,84,0.11)',
        borderRadius: 10,
        padding: 20,
        boxShadow: '0px 4px 6px rgba(85, 84, 84, 0.65)',
        gap: 3,
    },
    botao: {
        width: "100%",
        backgroundColor: "#0d2eeb"
    },
    genero: {
        textAlign: "center",
        fontWeight: "bold"
    },
    titulo: {
        textAlign: "center"
    },

    imagem: {
        width: "100%",
        heigth: "300",
        borderRadius: "5px"

    }

}

export default Aula04_Filmes