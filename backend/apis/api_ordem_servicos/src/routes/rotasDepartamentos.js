import { Router } from "express";
import { BD } from "../../db.js";

const router = Router();

//Criando o endpoint para listar todos os usuarios
router.get('/departamntos', async(req, res) =>{
    try{
        //cria uma variavel para enviar o comando sql
        const query = `SELECT * FROM departamentos`

        //cria uma variavel para receber o retorno do sql
        const departamentos = await BD.query(query);

        //retorno para a pagina, o json com os dados 
        //buscados do sql
       return res.status(200).json(departamentos.rows);//200 ok
    }catch(error){
        console.error('Erro ao listar departamento', error.message);
        return res.status(500).json({error: 'Erro ao listar departamento'})
    }
})

//Endpoint seguro contra sql Injection
router.post('/departamentos', async(req, res) => {
    const {nome, descricao} = req.body;
    try{
        const comando = `INSERT INTO DEPARTAMENTOS(nome, descricao) VALUES($1, $2)`
        const valores = [nome, descricao];

        await BD.query(comando, valores)
        console.log(comando,valores);

       return res.status(201).json("Deparatamento cadastrado.");
    }catch(error){
        console.error('Erro ao cadastrar departamento', error.message);
      return  res.status(500).json({error: 'Erro ao cadastrar departamento'})
    }
})

// endpoint para atualizar um unico usuário
// recebendo o parametro pelo id e buscando o usuario
router.put('/departamentos/:id_departamento', async(req, res) =>{
    // Id recebido via parametro
    const {id_departamento} = req.params;

    // Dados do usuario recebido via Corpo da página
    const {nome, descricao} = req.body;
    try{
        //Verificar se o usuario existe
        const verificarDepartamento = await BD.query(`SELECT * FROM DEPARTAMENTOS
            WHERE id_departamento = $1`, [id_departamento])
        if(verificarDepartamento.rows.length === 0){
            return res.status(404).json({message: 'Departamento não encontrado'})
        }
        // Atualiza todos os campos da tabela(PUT Substituição completa)
        const comando = `UPDATE DEPARTAMENTOS SET nome = $1, descricao =$2 WHERE
        id_departamento = $3`;
        const valores = [nome, descricao, id_usuario];
        await BD.query(comando, valores);

        return res.status(200).json('Departameno foi atualizado!');
    }catch(error){
        console.error('Erro ao departamento usuários', error.message);
        return  res.status(500).json({error: 'Erro ao atualizar departamento'})
    }
})

export default router