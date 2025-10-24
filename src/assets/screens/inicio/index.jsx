//import { Image, Text } from "react-native";
import { LoginContainer, StyledText, StyledImage, StyledImage2 } from "./styles";

export default function Início(){
    return(
        <LoginContainer>
            <StyledImage2 source={require('../../images/boina.jpg')}/> <StyledImage source={require('../../images/cone.jpg')} />
            <StyledText>ParkingInBlinders</StyledText>
        </LoginContainer>
    )
}

