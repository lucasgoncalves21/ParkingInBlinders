import styled from "styled-components/native";

export const LoginContainer = styled.View`
  flex: 1;
  background-color: #323234;
  justify-content: center;
  align-items: center;
`;

export const Title = styled.Text`
  font-size: 40px;
  color: white;
  margin: 15px;
  font-family: serif;
`;

export const Logo = styled.Image`
  width: 110px;
  height: 110px;
  margin-bottom: -35px;
  z-index: 1;
`;

export const Button = styled.TouchableOpacity`
  width: 80%;
  padding: 15px;
  margin: 10px;
  background-color: #ff6600;
  border-radius: 10px;
`;

export const ButtonText = styled.Text`
  color: white;
  font-size: 20px;
  text-align: center;
  font-family: serif;
`;

export const Image = styled.Image`
    width: 170px;
    height: 170px;
    margin-bottom: 20px;
`;
