const Aula05 = () =>{
    function botaoClique(){
        alert('Clicou')
    }

    const entradaMouse = () =>{
        
    }

    const saidaMouse = () =>{

    }

    const alertarCor = (event) =>{
        if(event.key == 'a'){
            event.target.style.backgroundColor = 'blue';
        }if(event.key == 'v'){
             event.target.style.backgroundColor = 'green';
        }if(event.key == 'c'){
             event.target.style.backgroundColor = 'gray';
        }if(event.key == 'r'){
             event.target.style.backgroundColor = 'purple';
        }   
    }

    return(
        <div>
            <h2>Aula 05 - Eventos de um componente</h2>
            <h3>Os eventos </h3>
            <p>Evento onClick - clique do usuario em qualquer elemento</p>
            <button onClick={botaoClique}> Clique Aqui</button>
            <p onDoubleClick={() => alert("Duplo clique")}>Este paragrafo recebe um duplo clique</p>
            <p>Evento onChange - Sempre que um campo de entrada é alterado</p>

            <input type="text" onChange={(event) => console.log(event.target.value)}  />

            <select name="" id="" onChange={(event) => console.log(event.target.value)}>
                <option value="1A">1º A</option>
                <option value="2A">2º A</option>
                <option value="3A">3º A</option>
                <option value="3B">3º B</option>
            </select>

            <hr />
            <p>Evento mouseEnter / onMouseLeave</p>
            <p onMouseEnter={entradaMouse} onMouseLeave={saidaMouse}>Passe o mouse aqui</p>

            <hr />
            <p>Evento oneyDown - Aciona evento </p>
            <input type="text" onKeyDown={(event) => alert(event.key)} />
            <input type="text" onKeyDown={alertarCor} placeholder="a- azul, v-verde, c-cinza, r-roxo" />
        </div>
    )
}

export default Aula05;