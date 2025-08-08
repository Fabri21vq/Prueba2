import React from 'react'
import { Button, Text, View } from 'react-native'

import { CommonActions, useNavigation } from '@react-navigation/native'
import { styles } from '../theme/appTheme';


interface Persona {
        id: number;
        nombre: string;
        apellido: string;
    }
    
export const Screen2 = () => {
    
    const navigation = useNavigation();

    const persona : Persona = {
        id:3 ,
        nombre: 'Paul',
        apellido: 'Perez',
    }
    return (

        

        <View style={styles.containerform} >   
            <Text style={styles.titleWelcome}>Screen 2</Text>
            <Button title="Ir Screen 1" onPress={()=> navigation.dispatch(CommonActions.navigate({name: 'Pantalla3' }))}/>
        </View>
    )
}