import styled from "styled-components/native";

export const Container = styled.View`
  flex: 1;
  background-color: #323234;
  padding: 20px;
`;

export const Title = styled.Text`
  font-size: 40px;
  color: white;
  margin-bottom: 20px;
  text-align: center;
  font-family: serif;
  margin-top: 20px;
`;

export const Input = styled.TextInput`
  width: 100%;
  background-color: white;
  padding: 12px;
  margin-bottom: 20px;
  border-radius: 8px;
  margin-top: 15px;
`;

export const List = styled.FlatList`
  flex: 1;
`;

export const Item = styled.View`
  flex-direction: row;
  justify-content: space-between;
  background-color: #444;
  padding: 15px;
  border-radius: 8px;
  margin-bottom: 10px;
`;

export const ItemText = styled.Text`
  color: white;
  font-size: 16px;
`;

export const Text = styled.Text`
    color: white;
    text-align: center;
    width: 60px;
    font-size: 18px;
`

export const TableHeader = styled.View`
  flex-direction: row;
  justify-content: space-between;
  padding: 5px;
  border-bottom-width: 0px;
  margin-bottom: 10px;
  margin-top: 20px;
`;

export const Button = styled.TouchableOpacity`
  color: black;
  border-radius: 3px;
  align-self: flex-start;
`

export const ButtonText = styled.Text`
  color: white;
  align-self: flex-start;
  font-size: 20px;
`