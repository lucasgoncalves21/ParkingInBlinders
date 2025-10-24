import styled from "styled-components/native";

export const Container = styled.View`
  flex: 1;
  background-color: #323234;
  justify-content: center;
  align-items: center;
  padding: 20px;
`;

export const Title = styled.Text`
  font-size: 35px;
  font-weight: bold;
  color: white;
  margin-bottom: 50px;
  font-family: serif;
`;

export const Label = styled.Text`
  font-size: 20px;
  color: white;
  margin-bottom: 15px;
  font-family: serif;
`;

export const ValueBox = styled.View`
  width: 80%;
  padding: 15px;
  margin-bottom: 40px;
  background-color: white;
  border-radius: 10px;
`;

export const ValueText = styled.Text`
  font-size: 25px;
  text-align: center;
  color: black;
  font-weight: bold;
  font-family: serif;
`;

export const Button = styled.TouchableOpacity`
  width: 40%;
  padding: 15px;
  background-color: white;
  border-radius: 20px;
  margin: 15px;
`;

export const ButtonText = styled.Text`
  color: black;
  font-size: 18px;
  text-align: center;
  font-weight: bold;
  font-family: serif;
`;
