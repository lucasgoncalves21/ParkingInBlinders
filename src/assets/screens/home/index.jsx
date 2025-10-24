import { TouchableOpacity } from "react-native";
import { LoginContainer, Title, Logo, Button, ButtonText, Image } from "./styles";
import { useNavigation } from "@react-navigation/native";

export default function Home(){
  const navigation = useNavigation()
  return (
    <LoginContainer>
      <Logo source={require('../../images/boina.jpg')}/> <Image source={require('../../images/cone.jpg')}/>
      <Title>ParkingInBlinders</Title>
      <Button>
        <TouchableOpacity onPress={() => navigation.navigate("Login")}>
        <ButtonText>Login</ButtonText>
        </TouchableOpacity>
      </Button>
      <Button>
        <TouchableOpacity onPress={() => navigation.navigate("Cadastro")}>
        <ButtonText>Cadastro</ButtonText>
        </TouchableOpacity>
      </Button>
    </LoginContainer>
  );
}
