import styled from "styled-components/native";

export const Container = styled.View`
  flex: 1;
  background-color: #323234;
  justify-content: center;
  align-items: center;
  padding: 20px;
`;

export const Logo = styled.Image`
  width: 120px;
  height: 120px;
  margin-bottom: -35px;
  z-index: 1;
`;

export const Title = styled.Text`
  font-size: 30px;
  font-weight: bold;
  color: white;
  margin-bottom: 30px;
  font-family: serif;
`;

export const Button = styled.TouchableOpacity`
  width: 70%;
  padding: 15px;
  margin: 15px;
  background-color: white;
  border-radius: 20px;
`;

export const ButtonText = styled.Text`
  color: black;
  font-size: 18px;
  text-align: center;
  font-weight: bold;
  font-family: serif;
`;

export const Image = styled.Image`
     width: 170px;
    height: 170px;
    margin-bottom: 20px;
`

export const Button1 = styled.TouchableOpacity`
  width: 30%;
  padding: 10px;
  margin: 55px;
  background-color: white;
  border-radius: 20px;
  margin-bottom: 25px;
`;

export const ButtonText1 = styled.Text`
  color: black;
  font-size: 18px;
  text-align: center;
  font-weight: bold;
  font-family: serif;
`;
