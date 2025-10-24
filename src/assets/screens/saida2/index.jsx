import React from "react";
import { useNavigation, useRoute } from "@react-navigation/native";
import {
  Container,
  Title,
  Label,
  ValueBox,
  ValueText,
  Button,
  ButtonText,
} from "./styles";

export default function Saida2() {
  const navigation = useNavigation();
  const route = useRoute();

  const { valor } = route.params || { valor: 0 };

  return (
    <Container>
      <Title>Saída</Title>
      <Label>Valor a ser pago</Label>

      <ValueBox>
        <ValueText>R$ {Number(valor).toFixed(2)}</ValueText>
      </ValueBox>

      <Button onPress={() => navigation.navigate("Menu")}>
        <ButtonText>Confirmar</ButtonText>
      </Button>
    </Container>
  );
}
