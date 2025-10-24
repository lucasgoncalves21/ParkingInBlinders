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

export default function Saida() {
  const navigation = useNavigation();
  const [placa, setPlaca] = useState("");
  const [dataSaida, setDataSaida] = useState("");
  const [horaSaida, setHoraSaida] = useState("");

  const handleAvancar = async () => {
    try {
      const response = await axios.post(
        "https://parkingapisenai.azurewebsites.net/api/saida", // ajuste se necessário
        {
          placa,
          dataSaida,
          horaSaida,
        }
      );

      // Supondo que a API retorne o valor a ser pago:
      const valor = response.data.valor || 0;

      navigation.navigate("Saida2", { valor });
    } catch (error) {
      console.error("Erro ao registrar saída:", error);
      alert("Erro ao registrar saída. Verifique os dados e tente novamente.");
    }
  };

  return (
    <Container>
      <Button1 onPress={() => navigation.navigate("Menu")}>
        <ButtonText1>Voltar</ButtonText1>
      </Button1>

      <Title>Saída</Title>

      <Input
        placeholder="Placa do carro"
        placeholderTextColor="black"
        value={placa}
        onChangeText={setPlaca}
      />
      <Input
        placeholder="Data de saída"
        placeholderTextColor="black"
        value={dataSaida}
        onChangeText={setDataSaida}
      />
      <Input
        placeholder="Horário de saída"
        placeholderTextColor="black"
        value={horaSaida}
        onChangeText={setHoraSaida}
      />

      <Button onPress={handleAvancar}>
        <ButtonText>Avançar</ButtonText>
      </Button>
    </Container>
  );
}
