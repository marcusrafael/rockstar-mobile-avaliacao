import { StyleSheet, Text, View, FlatList, Button } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useNotificacoes } from '../contextos/NotificacoesContexto.js';
import { useState, useCallback } from 'react';
import Postagem from '../objetos/Postagem.js';
import PostagemComponente from '../componentes/PostagemComponente.js';


const API_URL = "http://192.168.0.105:3000";

function getPostagens() {
    // const response = fetch(``);

    // console.log(response);

    // if (!response.ok) {
    //     throw new Error('Erro ao buscar jogos');
    // }

    // const dados = response.json();

    // return dados.map(postagem =>
    //     new Postagem(
    //         postagem.id,
    //         postagem.usuario,
    //         postagem.imagem,
    //         postagem.legenda,
    //         postagem.curtidas,
    //         postagem.comentarios,
    //         postagem.repostagens,
    //         postagem.compartilhamentos,
    //         postagem.salvamentos,
    //     )
    // );
}

export default function FeedTela({ navigation }) {

    const { notificacoes, getNotificacoes } = useNotificacoes();

    const [postagens, setPostagens] = useState([]);

    useFocusEffect(
        useCallback(() => {
            function carregarPostagens() {
                try {
                    const dados = getPostagens();
                    setPostagens(dados);
                } catch (error) {
                    console.error('Erro ao carregar postagens:', error);
                }
            }

            carregarPostagens();
            getNotificacoes();
        }, [])
    );

    return (
        <View style={styles.container}>
            <View style={styles.cabecalho}>
                <Text style={styles.titulo}>Rockstar North</Text>

                <Button
                    title={`${notificacoes?.usuario ?? 'Usuário'} (${notificacoes?.notificacoes ?? 0})`}
                    onPress={() => {}}
                    color="#FFD700"
                />
            </View>

            <Button
                title="Postar"
                onPress={() => {}}
                color="#FFD700"
            />

            <FlatList
                data={postagens}
                renderItem={({ item }) => (
                    <PostagemComponente postagem={item} />
                )}
                keyExtractor={(item) => item.id.toString()}
                showsVerticalScrollIndicator={false}
            />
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
});
