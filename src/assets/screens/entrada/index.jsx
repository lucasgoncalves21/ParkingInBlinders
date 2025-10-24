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
} from "./styles";

export default function Entrada() {
  const navigation = useNavigation();
  const [placa, setPlaca] = useState("");
  const [dataEntrada, setDataEntrada] = useState("");
  const [horaEntrada, setHoraEntrada] = useState("");

  const handleConfirmar = async () => {
    try {
      const response = await axios.post(
        "https://parkingapisenai.azurewebsites.net/api/entrada", // verifique se esse é o endpoint correto
        {
          placa,
          dataEntrada,
          horaEntrada,
        }
      );
      alert("Entrada registrada com sucesso!");
      navigation.navigate("Menu");
    } catch (error) {
      console.error("Erro ao registrar entrada:", error);
      alert("Erro ao registrar entrada.");
    }
  };

  return (
    <Container>
      <Button1 onPress={() => navigation.navigate("Menu")}>
        <ButtonText1>Voltar</ButtonText1>
      </Button1>

      <Title>Entrada</Title>

      <Input
        placeholder="Placa do carro"
        placeholderTextColor="black"
        value={placa}
        onChangeText={setPlaca}
      />
      <Input
        placeholder="Data de entrada"
        placeholderTextColor="black"
        value={dataEntrada}
        onChangeText={setDataEntrada}
      />
      <Input
        placeholder="Horário de entrada"
        placeholderTextColor="black"
        value={horaEntrada}
        onChangeText={setHoraEntrada}
      />

      <Button onPress={handleConfirmar}>
        <ButtonText>Confirmar</ButtonText>
      </Button>
    </Container>
  );
}
