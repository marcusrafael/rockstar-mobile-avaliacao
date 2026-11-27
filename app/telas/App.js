import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NotificacoesProvider } from '../contextos/NotificacoesContexto.js';

import FeedTela from './FeedTela.js';
import PostarTela from './PostarTela.js';
import JogosTela from './JogosTela.js';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NotificacoesProvider>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen name="FeedTela" component={FeedTela} />
          <Stack.Screen name="PostarTela" component={PostarTela} />
          <Stack.Screen name="JogosTela" component={JogosTela} />
        </Stack.Navigator>
      </NavigationContainer>
    </NotificacoesProvider>
  );
}
