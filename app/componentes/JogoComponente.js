import {
    StyleSheet,
    Text,
    View,
} from 'react-native';

export default function JogoComponente({ jogo }) {
    return (
        <View style={styles.jogo}>
            <View style={styles.avatar}>
                <Text style={styles.avatarTexto}>
                    {jogo.charAt(1).toUpperCase()}
                </Text>
            </View>
            <View style={styles.conteudo}>
                <Text style={styles.mensagem}>
                    {jogo}
                </Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    jogo: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    avatar: {
        width: 45,
        height: 45,
        borderRadius: 25,
        backgroundColor: '#ddd',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    avatarTexto: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    conteudo: {
        flex: 1,
    },
    mensagem: {
        fontSize: 14,
        color: '#333',
    },
});
