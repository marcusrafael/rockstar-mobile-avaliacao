import { StyleSheet, Text, View, FlatList, Button } from 'react-native';
import { useNotificacoes } from '../contextos/NotificacoesContexto.js';
import { useFocusEffect } from '@react-navigation/native';
import { useCallback } from 'react';
import JogoComponente from '../componentes/JogoComponente.js';


export default function JogosTela({ navigation }) {

    const { notificacoes, getNotificacoes } = useNotificacoes();

    useFocusEffect(
        useCallback(() => {
            getNotificacoes();
        }, [])
    );

    return (
        <View style={styles.container}>

            <View style={styles.cabecalho}>
                <Button
                    color="#FFD700"
                    title={`${notificacoes?.usuario ?? 'Usuário'} (${notificacoes?.notificacoes ?? 0})`} />
                <Text style={styles.titulo}>
                    Jogos
                </Text>
            </View>

            <Text style={styles.subtitulo}>
                Recentes
            </Text>

            <FlatList
                data={notificacoes.lista}
                renderItem={({ item }) => (
                    <JogoComponente jogo={item} />
                )}
                keyExtractor={(item, index) => index.toString()}
                showsVerticalScrollIndicator={false}
                ListEmptyComponent={
                    <Text style={styles.vazio}>
                        Você não possui jogos.
                    </Text>
                }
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
        alignItems: 'center',
        padding: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    titulo: {
        fontSize: 24,
        fontWeight: 'bold',
        marginLeft: 15,
    },
    subtitulo: {
        fontSize: 18,
        fontWeight: 'bold',
        padding: 15,
    },
    vazio: {
        textAlign: 'center',
        color: '#999',
        marginTop: 40,
    },
});
