import { View, Text, StyleSheet, Pressable, Image } from 'react-native'
import React from 'react'

const SearchButton = ({ onPress, text, icon, type = 'search' }) => {
    return (
        <Pressable
            onPress={onPress}
            style={[styles.container, styles[`container_${type}`]]}>
            <View style={styles.containerElem}>
                <Image source={icon} style={styles.icon}></Image>
                <Text
                    style={styles.text}>
                    {text}</Text>
            </View>


        </Pressable>
    )
}
const styles = StyleSheet.create({
    container: {
        backgroundColor: '#647CFA',
        alignItems: 'center',


    },
    container_history: {
        width: 40,
        height: 40,
        borderRadius: 9,
        padding: 10,
    },
    container_search: {
        width: '80%',
        height: 42,
        borderRadius: 9,
        padding: 10,
        
        marginTop: 20,
       alignSelf: 'center',
    },

    text: {
        color: '#FFFFFF',
        fontFamily: "Montserrat-Medium",
        fontSize: 14,

    },
    icon: {
        marginRight: 5,
        marginLeft: 2,

    },
    containerElem: {
        flexDirection: 'row',
    }

})
export default SearchButton