import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";

import Login from "./src/screens/login";
import Cadastro from "./src/screens/cadastro";
import Entrada from "./src/screens/entrada";
import Saida from "./src/screens/saida";
import Relatorio from "./src/screens/relatorio";
import Historico from "./src/screens/historico";

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{
          headerStyle: { backgroundColor: "#323234" },
          headerTintColor: "#fff",
          headerTitleAlign: "center",
        }}
      >
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Cadastro" component={Cadastro} />
        <Stack.Screen name="Entrada" component={Entrada} />
        <Stack.Screen name="Saída" component={Saida} />
        <Stack.Screen name="Relatório" component={Relatorio} />
        <Stack.Screen name="Histórico" component={Historico} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}