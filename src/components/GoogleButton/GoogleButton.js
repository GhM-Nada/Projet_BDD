import { View, Text , StyleSheet , TouchableOpacity, Image} from 'react-native'
import React from 'react'

const GoogleButton = ({onPress }) => {
  return (
    <TouchableOpacity
    onPress={onPress}
    style={styles.container}>
      <Image source={require('../../../assets/images/Google.png')}
         style={{}}/>
      <Text
      style={styles.text}>
        Google </Text>
    </TouchableOpacity>
  )
}
const styles=StyleSheet.create({
    container:{
    flexDirection:'row',
    justifyContent: 'center',
    backgroundColor : '#FFFFFF',
    width : '92%',
    height: 42,
    borderWidth : 1,
    borderColor : '#647CFA',
    borderRadius : 9,
    padding:10 ,
    marginLeft: 8,
    marginVertical: 15  ,
    
    
    },
    text:{
    color: '#647CFA',
    fontFamily: "Montserrat-Medium",
    fontSize:15,
    marginLeft : 10,
    alignSelf: 'center',
    },

})
export default GoogleButton