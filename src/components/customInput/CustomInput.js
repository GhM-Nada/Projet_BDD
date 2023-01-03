import { View,StyleSheet,Text, TextInput ,useWindowDimensions ,Image} from 'react-native'
import React from 'react'
import { Controller } from 'react-hook-form';

const CustomInput = ({txt,control,name, placeholder , secureTextEntry , icon, rules={}}) => {
  
  return (
    
     <Controller
     control={control}
     name={name}
     rules={rules}
     render={({field :{value , onChange , onBlur },fieldState: {error}}) =>(
        <View style={styles.root}>
        <Text style={styles.Text}>  {txt} </Text>
        <View style={[styles.container,{borderColor  :  error ?'red':'#647CFA' }]}>
        <Image source={icon}
             style={styles.image}/>
        <TextInput style={[styles.input, {}]}
        value={value}
        onChangeText = {onChange}
        placeholder={placeholder}
        onBlur={onBlur}
        placeholderTextColor='#C3C7EA'
        secureTextEntry={secureTextEntry}
         />
          </View>
          {error && (
            <Text style={{
                color:'red' ,
                fontFamily: "Montserrat-Medium",
                fontSize : 12,
            }}> {error.message || 'Error'} </Text>
          )}
          </View>
     )}
     />
   
  )}

const styles =StyleSheet.create({
    root :{
        backgroundColor : '#FFFFFFF',
        width : '100%',
        padding: 5,
    },
    container :{
        backgroundColor : '#FFFFFFF',
        width : '94%',
         height: 44,
        borderWidth : 1,
        borderColor : '#647CFA',
        borderRadius : 9,
        paddingLeft : 7,
        flexDirection: 'row', 
        alignItems : 'center',
      
        
    },
    Text: {
        color:'#647CFA' ,
        paddingBottom : 5,
        fontFamily: "Montserrat-Medium",
        fontSize : 12,

    },
   
    input: {
        flex: 1,
        fontFamily: "Montserrat-Medium",
        fontSize : 13,
        color:'#000000'
    },
    image: {
       marginRight : 5,
        height: 15,
        width: 15,
        resizeMode: 'stretch',
       
    },
})
export default CustomInput