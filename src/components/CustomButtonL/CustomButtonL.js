import { View, Text , StyleSheet , Pressable,TouchableOpacity} from 'react-native'
import React from 'react'

const CustomButtonL = ({onPress , text}) => {
  return (
    
    <Pressable 
    onPress={onPress}
    style={styles.container}>
     
      <Text
      style={styles.text}>
        {text}</Text>
     
     
    </Pressable>
  )
}
const styles=StyleSheet.create({
    container:{
    backgroundColor : '#647CFA',
    width : '92%',
    height: 42,
    borderRadius : 9,
    padding:7 ,
    marginLeft: 17,
    marginVertical: 25  ,
    alignItems : 'center',
    },
    text:{
    color: '#FFFFFF',
    fontFamily: "Montserrat-Medium",
    fontSize:14,
    },

})
export default CustomButtonL