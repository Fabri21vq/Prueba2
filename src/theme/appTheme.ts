import React from 'react'
import { StyleSheet } from 'react-native';
import { PRIMARY_COLOR } from '../components/constants';

export const styles = StyleSheet.create ({
    titleWelcome: {
        fontSize: 17,
        fontWeight: 'bold',
        color: 'black'
    },
    textDescription: {
        fontSize: 15,
        color: 'black',
        paddingVertical: 10
    }, 
    containerform: {
        marginVertical: 10
    },
    iconForm: {
        position: 'absolute',
        bottom: 15,
        right: 10
    }, 
    textRedirect: {
        fontSize: 15,
        fontWeight: 'bold',
        color: 'black',
        textAlign: 'center',
        marginTop: 20
    }

})