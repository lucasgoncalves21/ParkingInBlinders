import { useNavigation } from "@react-navigation/native";
import { Container, Logo, Title, Button, ButtonText, Image, Button1, ButtonText1 } from "./styles";

export default function Menu({}) {
  const navigation = useNavigation()
  return (
    <Container>
      <Logo source={require('../../images/boina.jpg')}/> <Image source={require('../../images/cone.jpg')}/>
      <Title>ParkingInBlinders</Title>

      <Button onPress={() => navigation.navigate("Entrada")}>
        <ButtonText>Entrada</ButtonText>
      </Button>

      <Button onPress={() => navigation.navigate("Saida")}>
        <ButtonText>Saída</ButtonText>
      </Button>

      <Button onPress={() => navigation.navigate("Relatorio")}>
        <ButtonText>Relatório</ButtonText>
      </Button>

      <Button onPress={() => navigation.navigate("Historico")}>
        <ButtonText>Histórico</ButtonText>
      </Button>

      <Button1 onPress={() => navigation.navigate("Home")}>
        <ButtonText1>Sair</ButtonText1>
      </Button1>
    </Container>
  );
}
