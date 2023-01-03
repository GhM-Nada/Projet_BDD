import { View, Text , StyleSheet , Pressable, Image, TouchableOpacity} from 'react-native'
import React from 'react'

const CallButton = ({onPress}) => {
  
  return (
    
    <TouchableOpacity
    onPress={()=> console.log("Pressed")}
    style={styles.container}>
      <Image 
      style={styles.image}
      source={require('../../../assets/images/call.png')}
       />
      
  </TouchableOpacity>
  )}
const styles=StyleSheet.create({
    container:{

    justifyContent: 'center',
   marginTop:15,
    backgroundColor : '#647CFA',
    width : 45,
    height: 45,
    borderRadius : 9,
    marginLeft: 10,
 
    marginBottom: 10  ,
    
    
    },
    image:{
      width : 34,
      height: 34,
      alignSelf:'center',
    },

})
export default CallButton