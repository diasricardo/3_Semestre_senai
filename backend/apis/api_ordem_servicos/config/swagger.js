const documentacao = {
    openapi: '3.0.3',
    info: {
        title: 'API Ordem de Serviços',
        description: 'Documentação da API de Ordens de Serviço',
        version: '1.0.0'
    },
    servers: [
        {
            url: 'http://localhost:3000',
            description: 'Localhost'
        }
    ],
    tags: [
        { name: "Usuários", description: "Operações relacionadas aos usuários" },
        { name: "Departamentos", description: "Operações relacionadas a departamentos" }
    ],
    paths: {
        "/usuarios": {
            get: {
                tags: ["Usuários"],
                summary: "Listar usuários",
                responses: {
                    200: {
                        description: "Dados Obtidos com sucesso",
                        content: {
                            "apllication/json": {
                                schema: {
                                    type: "array",
                                    items: { $ref: "#/components/schemas/Lista_Usuarios" }
                                }
                            }
                        }
                    }
                }
            },
            post: {
                tags: ["Usuários"],
                summary: "Cadastrar novo usuário",
                description: "Recebe nome, email, senha para cadastrar novo usuario",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/Cadastro_Usuario"
                            }
                        }
                    }
                },
                responses: {
                    201: {
                        description: "Usuario cadastrado com sucesso"
                    },
                    400: {
                        description: "Erro na requisição(Preencha todos os campos)"
                    },
                    500: {
                        description: "Erro interno no servidor"
                    }
                }
            }
        },
        "/usuarios/{id_usuario}":{
            put:{
                tags:["Usuários"],
                summary: "Atualizar usuário completo",
                description: `Atualiza todos os campos de um usuário existente, sendo necessário
                enviar todos os campos(nome, email, senha)`,
                parameters: [
                    {
                        name: "id_usuario",
                        in: "path",
                        required: true,
                        description: "ID do usuario a ser atualizado",
                        schema:{type: "integer"},
                        example: 1
                    }
                ],
                requestBody:{
                    required: true,
                    content:{
                        "application/json" : {
                            schema: {$ref: "#/components/schemas/Atualizacao_Usuario"}
                        }
                    }
                },
                responses:{
                    200: {
                        description: "Usuario atualizado com sucesso",
                        content:{"application/json": {example: "Usuario atualizado"}}
                    },
                    404: {
                        description: "Usuario não encontrado",
                        content:{"application/json": {example: "Usuario não encontrado"}}
                    },
                    500: {
                        description: "Erro no servidor"
                    }
                }
            },
            patch:{
                tags:["Usuários"],
                summary: "Atualizar parcialmente o usuário",
                description: `Atualiza apenas os campos enviado, não sendo necessário
                enviar todos os campos`,
                parameters: [
                    {
                        name: "id_usuario",
                        in: "path",
                        required: true,
                        description: "ID do usuario a ser atualizado",
                        schema:{type: "integer"},
                        example: 1
                    }
                ],
                requestBody:{
                    required: true,
                    content:{
                        "application/json" : {
                            schema: {$ref: "#/components/schemas/Atualizacao_Parcial_Usuario"},
                            examples: {
                                apenas_nome: {summary: "Atualizar apenas o nome", value: {nome: "Novo Nome"}},
                                apenas_email: {summary: "Atualizar apenas o email", value: {email: "novo@email.com"}},
                            }
                        }
                    }
                },
                responses:{
                    200: {
                        description: "Usuario atualizado com sucesso",
                        content:{"application/json": {example: "Usuario atualizado"}}
                    },
                    400: {
                        description: "Nenhum campo a ser atualizado"
                    },
                    404: {
                        description: "Usuario não encontrado",
                        content:{"application/json": {example: "Usuario não encontrado"}}
                    },
                    500: {
                        description: "Erro no servidor"
                    }
                }
            },
            delete:{
                tags:["Usuários"],
                summary: "Remover o usuário",
                description: `Remover usuario`,
                parameters: [
                    {
                        name: "id_usuario",
                        in: "path",
                        required: true,
                        description: "ID do usuario a ser removido",
                        schema:{type: "integer"},
                        example: 1
                    }
                ],
                responses:{
                    200: {
                        description: "Usuario removido com sucesso",
                        content:{"application/json": {example: "Usuario removido"}}
                    },
                    500: {
                        description: "Erro no servidor"
                    }
                }
            }

        },
        "/departamentos": {
            
        }
    },
    components: {
        schemas: {
            Lista_Usuarios: {
                type: "object",
                properties: {
                    id: { type: "integer", example: 1 },
                    nome: { type: "string", example: "Ricardo" },
                    email: { type: "string", example: "ricardo@email.com" }
                }
            },
            Cadastro_Usuario: {
                type: "object",
                properties: {
                    nome: { type: "string", example: "Ricardo" },
                    email: { type: "string", example: "ricardo@email.com" },
                    senha: { type: "string", example: "Senha123" }
                }
            },
            Atualizacao_Usuario: {
                type: "object",
                required:["nome", "email", "senha"],
                properties: {
                    nome: { type: "string", example: "Ricardo" },
                    email: { type: "string", example: "ricardo@email.com" },
                    senha: { type: "string", example: "Senha123" }
                }
            },
            Atualizacao_Parcial_Usuario: {
                type: "object",
                properties: {
                    nome: { type: "string", example: "Ricardo" },
                    email: { type: "string", example: "ricardo@email.com" },
                    senha: { type: "string", example: "Senha123" }
                }
            },
            Lista_Departamentos: {
                type: "object",
                properties: {
                    nome_departamento: { type: "string", example: "Cadeira do Douglas e do Ricardo"},
                    description: { type: "string", example: "Cadeira do Douglas e do Ricardo"}
                }
            }
        }
    }
}

export default documentacao