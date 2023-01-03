import { View, Text , StyleSheet , Pressable, Image,TouchableOpacity} from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native'
const ReturnButton = () => {
  const navigation = useNavigation();
  return (
    <TouchableOpacity 
    onPress={()=> navigation.goBack()}
    style={styles.container}>
      <Image 
      style={styles.image}
      source={require('../../../assets/images/return.png')}
       />
      
      </TouchableOpacity>
  )
}
const styles=StyleSheet.create({
    container:{

    justifyContent: 'center',
    backgroundColor : '#F3F6FF',
    width : 35,
    height: 35,
    borderRadius : 9,
    padding:10 ,
    marginLeft: 2,
    marginBottom: 10  ,
    
    
    },
    image:{
      width : 17,
      height: 17,
    },

})
export default ReturnButton