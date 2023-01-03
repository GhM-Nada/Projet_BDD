import { View,StyleSheet,Text ,useWindowDimensions ,Image} from 'react-native'
import React ,{useState}from 'react'
import { CheckBox } from 'react-native-elements'
const Customcheckbox = ({txt,checked, setChecked}) => {
    const {height}= useWindowDimensions();
   // const [checked, setChecked] = useState(false);
  return (
  
    <View style={styles.container}>  
<CheckBox
  checkedIcon={<Image source={require('../../../assets/images/checked.png')} />}
  uncheckedIcon={<Image source={require('../../../assets/images/unchecked.png')} />}
  checked={checked}
  onPress={setChecked }
/>
<Text style={styles.Text}> {txt} </Text>
    </View>

  
  )
}
const styles =StyleSheet.create({
    root :{
        backgroundColor : '#FFFFFFF',
        width : '100%',
       padding: 5,
        flexDirection: 'row', 
        justifyContent:'flex-start',
    },
    container :{
        backgroundColor : '#FFFFFFF',
        width : '42%',
         height: 44,
         marginRight: 30,
        borderWidth : 1,
        borderColor : '#647CFA',
        borderRadius : 9,
        alignItems:'baseline',
       flexDirection: 'row', 
        
    },
    Text: {
        color:'#647CFA' ,
        paddingBottom : 5,
        marginTop: 5,
        fontFamily: "Montserrat-Medium",
        fontSize : 13,

    },
   
   
   
})
export default Customcheckbox