import styled from "styled-components/native";

export const Container = styled.View`
  flex: 1;
  background-color: #323234;
  justify-content: center;
  align-items: center;
  padding: 20px;
`;

export const Title = styled.Text`
  font-size: 40px;
  color: white;
  margin-bottom: 25px;
  font-family: serif;
`;

export const Input = styled.TextInput`
  width: 80%;
  background-color: white;
  padding: 12px;
  margin: 13px;
  border-radius: 8px;
`;

export const Button = styled.TouchableOpacity`
  width: 40%;
  padding: 10px;
  background-color: #ff6600;
  border-radius: 8px;
  margin-top: 25px;
`;

export const ButtonText = styled.Text`
  color: white;
  font-size: 18px;
  text-align: center;
  font-family: serif;
`;

export const Logo = styled.Image`
  width: 120px;
  height: 120px;
  margin-bottom: -35px;
  z-index: 1;
`;

export const Image = styled.Image`
    width: 170px;
    height: 170px;
    margin-bottom: 5px;
`;

export const Button1 = styled.TouchableOpacity`
  color: black;
  border-radius: 3px;
  align-self: flex-start;
`

export const ButtonText1 = styled.Text`
  color: white;
  align-self: flex-start;
  font-size: 20px;
`