import styled from "styled-components/native";

export const Container = styled.View`
  flex: 1;
  background-color: #323234;
  padding: 20px;
`;

export const Title = styled.Text`
  font-size: 40px;
  color: white;
  margin-bottom: 50px;
  text-align: center;
  margin-top: 25px;
  font-family: serif;
`;

export const List = styled.FlatList`
  flex: 1;
`;

export const Item = styled.View`
  flex-direction: row;
  justify-content: space-between;
  background-color: white;
  padding: 15px;
  border-radius: 10px;
  margin-bottom: 10px;
  margin-top: 3px;
`;

export const ItemText = styled.Text`
  color: black;
  font-size: 17px;
  font-style: italic;
`;

export const Text = styled.Text`
    color: white;
    text-align: center;
    width: 60;
    font-size: 17;
`

export const TableHeader = styled.View`
  flex-direction: row;
  justify-content: space-between;
  padding: 5px;
  border-bottom-width: 0px;
  margin-bottom: 10px;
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