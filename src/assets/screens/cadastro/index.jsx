import React, { useState } from "react";
import { useNavigation } from "@react-navigation/native";
import axios from "axios";
import {
  Container,
  Input,
  Button,
  Button1,
  ButtonText1,
  ButtonText,
  Title,
  Logo,
  Image,
} from "./styles";

export default function Cadastro() {
  const navigation = useNavigation();
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const handleCadastro = async () => {
    try {
      const response = await axios.post(
        "https://parkingapisenai.azurewebsites.net/api/usuarios",
        {
          nome,
          email,
          senha,
        }
      );
      alert("Cadastro realizado com sucesso!");
      navigation.navigate("Menu");
    } catch (error) {
      console.error("Erro ao cadastrar:", error);
      alert("Erro ao cadastrar usuário.");
    }
  };

  return (
    <Container>
      <Button1 onPress={() => navigation.navigate("Home")}>
        <ButtonText1>Voltar</ButtonText1>
      </Button1>

      <Logo source={require("../../images/boina.jpg")} />
      <Image source={require("../../images/cone.jpg")} />
      <Title>Cadastro</Title>

      <Input
        placeholder="Nome"
        placeholderTextColor="black"
        value={nome}
        onChangeText={setNome}
      />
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

      <Button onPress={handleCadastro}>
        <ButtonText>Confirmar</ButtonText>
      </Button>
    </Container>
  );
}
