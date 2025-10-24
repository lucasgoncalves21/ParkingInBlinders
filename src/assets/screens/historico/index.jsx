import React, { useState, useEffect } from "react";
import { useNavigation } from "@react-navigation/native";
import axios from "axios";
import {
  Container,
  Title,
  Input,
  List,
  Item,
  ItemText,
  TableHeader,
  Text,
  Button,
  ButtonText,
} from "./styles";

export default function Historico() {
  const navigation = useNavigation();
  const [dados, setDados] = useState([]);
  const [filtroData, setFiltroData] = useState("");

  useEffect(() => {
    const carregarHistorico = async () => {
      try {
        const response = await axios.get(
          "https://parkingapisenai.azurewebsites.net/api/historico"
        );
        setDados(response.data);
      } catch (error) {
        console.error("Erro ao buscar histórico:", error);
        alert("Erro ao carregar o histórico.");
      }
    };

    carregarHistorico();
  }, []);

  const dadosFiltrados = dados.filter((item) =>
    item.data?.includes(filtroData)
  );

  return (
    <Container>
      <Button onPress={() => navigation.navigate("Menu")}>
        <ButtonText>Voltar</ButtonText>
      </Button>

      <Title>Histórico</Title>

      <Input
        placeholder="Data: dd/mm/aa"
        placeholderTextColor="black"
        value={filtroData}
        onChangeText={setFiltroData}
      />

      <TableHeader>
        <Text>Placa</Text>
        <Text>Horário</Text>
        <Text>Valor Pago</Text>
      </TableHeader>

      <List
        data={dadosFiltrados}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <Item>
            <ItemText>{item.placa}</ItemText>
            <ItemText>{item.horaEntrada} - {item.horaSaida}</ItemText>
            <ItemText>{item.valorPago}</ItemText>
          </Item>
        )}
      />
    </Container>
  );
}
