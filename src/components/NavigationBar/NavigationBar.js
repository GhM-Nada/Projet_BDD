import { View, Text, StyleSheet, Pressable, Image,  useWindowDimensions, } from 'react-native'
import React from 'react'
import CustomButton from '../CustomButton';
import home from '../../../assets/images/house.png';
import timeMachine from '../../../assets/images/TimeMachine.png';
import profile from '../../../assets/images/User.png';
import visit from '../../../assets/images/Visit.png';
import { useNavigation } from '@react-navigation/native';

const NavigationBar = () => {
    const { h} = useWindowDimensions();
    const navigation = useNavigation();
    const onHomePressed = () => {
        console.warn('home')
    }
    const onHistorySearchPressed = () => {
        navigation.navigate('Search')
    }
    const onLocationPressed = () => {
        console.warn('Location')
    }
    const onProfilePressed = () => {
        console.warn('profile')
    }
    return (
        <View style={{
            backgroundColor: '#F0F3FF',
            width: 300,
            height: 50,
            borderRadius: 10,
            padding: 10,
            margin: "8%",
            
            flexDirection: 'row',
            alignItems: 'center',
            position: 'absolute',
            top: h,
        }}>
            <Image  source={home}/>
            <Image  source={timeMachine}/>
            <Image  source={visit}/>
            <Image  source={profile}/>
          
        </View>
    )
}
const styles = StyleSheet.create({
    container: {
        backgroundColor: '#F0F3FF',
        width: 300,
        height: 50,
        borderRadius: 10,
        padding: 10,
        margin: "8%",
        
        flexDirection: 'row',
        alignItems: 'center',
        position: 'absolute',
       
       
       
    },

})
export default NavigationBar;