import React, { useState } from "react";
import { useNavigation } from "@react-navigation/native";
import axios from "axios";
import {
  Container,
  Input,
  Button,
  Button1,
  ButtonText,
  ButtonText1,
  Title,
  Logo,
  Image,
} from "./styles";

export default function Login() {
  const navigation = useNavigation();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const handleLogin = async () => {
    try {
      const response = await axios.post(
        "https://parkingapisenai.azurewebsites.net/api/login", // ajuste conforme seu backend
        { email, senha }
      );

      if (response.status === 200) {
        alert("Login realizado com sucesso!");
        navigation.navigate("Menu");
      }
    } catch (error) {
      console.error("Erro ao fazer login:", error);
      alert("Email ou senha incorretos!");
    }
  };

  return (
    <Container>
      <Button1 onPress={() => navigation.navigate("Menu")}>
        <ButtonText1>Voltar</ButtonText1>
      </Button1>

      <Logo source={require("../../images/boina.jpg")} />
      <Image source={require("../../images/cone.jpg")} />

      <Title>Login</Title>

      <Input
        placeholder="Email"
        placeholderTextColor="black"
        value={email}
        onChangeText={setEmail}
      />
      <Input
        placeholder="Senha"
        placeholderTextColor="black"
        secureTextEntry
        value={senha}
        onChangeText={setSenha}
      />

      <Button onPress={handleLogin}>
        <ButtonText>Confirmar</ButtonText>
      </Button>
    </Container>
  );
}
