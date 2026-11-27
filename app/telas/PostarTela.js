import { StyleSheet, Text, View, TextInput, Button, Alert } from 'react-native';
import { useEffect } from 'react';
import { useNotificacoes } from '../contextos/NotificacoesContexto.js';
import { useState } from 'react';


const API_URL = "http://192.168.0.105:3000";

function numeroAleatorio(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}


function enviarPostagem(usuario, imagem, legenda) {

    const response = fetch(``, {
        method: '',
        headers: {
            'Content-Type': 'application/json',
        },

        body: JSON.stringify({}),
    });
}

export default function PostarTela({ navigation }) {

    const [imagem, setImagem] = useState("");
    const [legenda, setLegenda] = useState("");

    const { notificacoes, getNotificacoes } = useNotificacoes();

    useEffect(() => { getNotificacoes() }, []);

    const imagensPermitidas = ['gtaiv', 'gtav', 'gtavi'];

    return (
        <View style={styles.container}>
            <View style={styles.cabecalho}>
                <Text style={styles.titulo}>Rockstar North</Text>
                <Button
                    title={`${notificacoes?.usuario ?? 'Usuário'} (${notificacoes?.notificacoes ?? 0})`}
                    onPress={() => { }}
                    color="#FFD700"
                />
            </View>
            <TextInput placeholder="Imagem" value={imagem} onChangeText={setImagem} />
            <TextInput placeholder="Legenda" value={legenda} onChangeText={setLegenda} />
            <Button title="Postar" color="#FFD700" onPress={() => {
                if (!imagensPermitidas.includes(imagem.trim().toLowerCase())) {
                    Alert.alert(
                        'Imagem inválida',
                        'Escolha: gtaiv, gtav ou gtavi.'
                    );
                    return;
                }
                enviarPostagem("@rockstar", imagem, legenda);
                // navigation.goBack();
            }} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    cabecalho: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 10,
    },
    titulo: {
        fontSize: 32,
        fontWeight: 'bold',
    },
    usuario: {
        fontSize: 14,
        color: "red",
    },
});
