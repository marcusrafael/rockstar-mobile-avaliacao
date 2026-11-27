// NÃO ALTERAR: Postagem.
export default class Postagem {
    constructor(id, usuario, imagem, legenda, curtidas, comentarios, repostagens, compartilhamentos, salvamentos) {
        this.id = id;
        this.usuario = usuario;
        this.imagem = imagem;
        this.legenda = legenda;
        this.curtidas = curtidas;
        this.comentarios = comentarios;
        this.repostagens = repostagens;
        this.compartilhamentos = compartilhamentos;
        this.salvamentos = salvamentos;
    }
}
