const express = require('express');

const api = express();
const PORT = 3000;

api.use(express.json());

let jogos = [];

let nextId = jogos.length + 1;

api.get('/notificacoes', (request, response) => {
    const notificacoes = {
        "usuario": "@rockstar", "notificacoes": jogos.length,
        "lista": jogos.map(
            jogo => `${jogo.usuario} postou: ${jogo.legenda}`
        )
    };
    console.log(notificacoes);
    response.status(200).json(notificacoes);
});

api.get('/jogos', (request, response) => {
    console.log(jogos);
    response.status(200).json(jogos);
});

api.post('/jogos', (request, response) => {
    const {
        usuario,
        imagem,
        legenda,
        curtidas,
        comentarios,
        repostagens,
        compartilhamentos,
        salvamentos,

    } = request.body;

    const jogo = {
        id: nextId++,
        usuario: usuario,
        imagem: imagem,
        legenda: legenda,
        curtidas: curtidas,
        comentarios: comentarios,
        repostagens: repostagens,
        compartilhamentos: compartilhamentos,
        salvamentos: salvamentos,
    };

    jogos.push(jogo);
    console.log(jogos);
    return response.status(201).json(jogo);
});

api.listen(PORT, '0.0.0.0', () => {
    console.log(`API da Rockstar executando em http://localhost:${PORT}`);
});
