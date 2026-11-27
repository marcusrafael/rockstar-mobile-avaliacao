
import {
    createContext,
    useContext,
    useState
} from 'react';
import Notificacoes from '../objetos/Notificacoes.js';

const NotificacoesContext = createContext(null);
const API_URL = "http://192.168.0.105:3000";


export function NotificacoesProvider({ children }) {
    const [notificacoes, setNotificacoes] = useState([]);

    function getNotificacoes() {
        // const response = fetch(``);

        // if (!response.ok) {
        //     throw new Error('Erro ao buscar notificações.');
        // }

        // const dados = response.json();

        // const asNotificacoes = new Notificacoes(
        //     dados.usuario,
        //     dados.notificacoes,
        //     dados.lista,
        // );

        // setNotificacoes(asNotificacoes);

        // return asNotificacoes;
    }

    return (
        <NotificacoesContext.Provider value={{ }}>
            {children}
        </NotificacoesContext.Provider>
    );
}

export function useNotificacoes() {
    return useContext(NotificacoesContext);
}
