import {
    Image,
    StyleSheet,
    Text,
    View,
} from 'react-native';

export default function PostagemComponente({ postagem }) {

    const imagens = {
        gtaiv: require('../imagens/gtaiv.png'),
        gtav: require('../imagens/gtav.png'),
        gtavi: require('../imagens/gtavi.png'),
    };

    return (
        <View style={styles.post}>

            {/* Cabeçalho */}
            <View style={styles.header}>
                <View style={styles.avatar}>
                    <Text style={styles.avatarText}>
                        {postagem.usuario[1]?.toUpperCase()}
                    </Text>
                </View>

                <Text style={styles.usuario}>
                    {postagem.usuario}
                </Text>
            </View>

            {/* Imagem */}
            <Image
                source={imagens[postagem.imagem]}
                style={styles.imagem}
                resizeMode="cover"
            />

            {/* Informacoes */}
            <Text style={styles.informacoes}>
                ❤️ {postagem.curtidas} 💬 {postagem.comentarios} 🔄 {postagem.repostagens} ✈️ {postagem.compartilhamentos} 💾 {postagem.salvamentos}
            </Text>

            {/* Legenda */}
            <Text style={styles.legenda}>
                <Text style={styles.usuario}>
                    {postagem.usuario}{' '}
                </Text>
                {postagem.legenda}
            </Text>

        </View>
    );
}

const styles = StyleSheet.create({
    post: {
        marginBottom: 20,
        borderBottomWidth: 0.5,
        borderBottomColor: '#ddd',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
    },
    avatar: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: '#ddd',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 10,
    },
    avatarText: {
        fontWeight: 'bold',
    },
    usuario: {
        fontWeight: 'bold',
        color: '#222',
    },
    imagem: {
        width: '100%',
        height: 350,
    },
    icone: {
        fontSize: 25,
    },
    informacoes: {
        flexDirection: 'row',
        paddingTop: 10,
        fontWeight: 'bold',
        marginHorizontal: 12,
        marginBottom: 12,
    },
    legenda: {
        marginHorizontal: 12,
        marginBottom: 12,
    },
});
