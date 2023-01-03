import { View, Text, StyleSheet, Pressable, Image } from 'react-native'
import React from 'react'
import ellipse from '../../../assets/images/Group1.png';

const HistoryBox = ({ text }) => {
    return (
        <View style={styles.container}>

            <Image source={ellipse} style={styles.icon} resizeMode='contain'></Image>
            <Text style={styles.text}>{text}</Text>
        </View>
    )
}
const styles = StyleSheet.create({
    container: {
        backgroundColor: '#F0F3FF',
        width: '100%',
        height: 72,
        padding: 10,
        flex: 1,
        flexDirection: 'row',

    },
    text: {
        color: '#000000',
        fontFamily: "Montserrat-Medium",
        fontSize: 15,
        flex: 1,
    },

    icon: {
        marginRight: 10,
    },

})
export default HistoryBox;