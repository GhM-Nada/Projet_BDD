import { View, Text , StyleSheet , Pressable,TouchableOpacity} from 'react-native'
import React from 'react'

const CustomButton = ({onPress , text}) => {
  return (
    <TouchableOpacity 
    onPress={onPress}
    style={styles.container}>
      <Text
      style={styles.text}>
        {text}</Text>
    </TouchableOpacity>
  )
}
const styles=StyleSheet.create({
    container:{
    backgroundColor : '#647CFA',
    width : '92%',
    height: 42,
    borderRadius : 9,
    padding:10 ,
    marginLeft: 8,
    marginVertical: 15  ,
    alignItems : 'center',
    },
    text:{
    color: '#FFFFFF',
    fontFamily: "Montserrat-Medium",
    fontSize:14,
    },

})
export default CustomButton