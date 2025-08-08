import React from "react";
import { Button, StatusBar, TouchableOpacity, View } from "react-native";
import { TitleComponent } from "../components/TitleComponent";
import { PRIMARY_COLOR } from "../components/constants";
import { BodyComponent } from "../components/BodyComponent";
import { styles } from "../theme/appTheme";
import { ButtonComponent } from "../components/ButtonComponent";
import { CommonActions, useNavigation } from "@react-navigation/native";


export const Screen1 = () => {

  const handleLogin = (): void => {};

  return (
    <View>
      <StatusBar backgroundColor={PRIMARY_COLOR} />
      <TitleComponent title="Primera Pantalla" />
      <BodyComponent>
        <View style={styles.containerform}></View>
        <ButtonComponent textButton="Imagen 1"handleLogin={handleLogin}/> 
        <ButtonComponent textButton="Imagen 2"handleLogin={handleLogin}/>
        <ButtonComponent textButton=">="handleLogin={handleLogin}/>
        <ButtonComponent textButton="<= "handleLogin={handleLogin}/>
      </BodyComponent>
    </View>
  );
};
