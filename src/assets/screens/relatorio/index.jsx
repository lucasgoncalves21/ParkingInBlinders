import { useNavigation } from "@react-navigation/native";
import { Container, Title, List, Item, ItemText, Text, TableHeader, Button, ButtonText } from "./styles";

const dados = [
  { placa: "BWE-7523", data: "12/08", hora: "14:24" },
  { placa: "IEU5V76", data: "12/08", hora: "15:16" }
];

export default function Relatorio(){
  const navigation = useNavigation()
  return (
    <Container>
      <Button onPress={() => navigation.navigate("Menu")}> 
      <ButtonText>Voltar</ButtonText>
      </Button>
      <Title>Relatório</Title>
      <TableHeader>
      <Text>Placa</Text>
      <Text>Data Entrada</Text>
      <Text>Horário Entrada</Text>
      </TableHeader>
      <List
        data={dados}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({item}) => (
          <Item>
            <ItemText>{item.placa}</ItemText>
            <ItemText>{item.data}</ItemText>
            <ItemText>{item.hora}</ItemText>
          </Item>
        )}
      />
    </Container>
  );
}

