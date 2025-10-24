import { StatusBar } from 'expo-status-bar';
import styled from 'styled-components/native';
import { createStaticNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Início from './src/assets/screens/inicio';
import Home from './src/assets/screens/home';
import Login from './src/assets/screens/login';
import Cadastro from './src/assets/screens/cadastro';
import Menu from './src/assets/screens/menu';
import Entrada from './src/assets/screens/entrada';
import Saida from './src/assets/screens/saida';
import Saida2 from './src/assets/screens/saida2';
import Relatorio from './src/assets/screens/relatorio';
import Historico from './src/assets/screens/historico';
import Cep from '.';

const ContainerApp = styled.SafeAreaView`
  flex: 1;
`
const RootStack =  createNativeStackNavigator({
  initialRouteName: "Home",
  screens: {
    Home: Home,
    Login: Login,
    Cadastro: Cadastro,
    Menu: Menu,
    Entrada: Entrada,
    Saida: Saida,
    Saida2: Saida2,
    Relatorio: Relatorio,
    Historico: Historico
  }
})

const Navigation = createStaticNavigation(RootStack)

export default function App() {
  return (
    <ContainerApp>
      <StatusBar hidden />
      <Navigation />
    </ContainerApp>
  );
}
