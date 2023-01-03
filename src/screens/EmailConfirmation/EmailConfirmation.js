import { View,StyleSheet, Text , Alert,Pressable} from 'react-native';
import React,{useState ,useEffect}  from 'react';
import CustomInput from '../../components/customInput/CustomInput';
import CustomButton from '../../components/CustomButton/CustomButton';
import ReturnButton from '../../components/ReturnButton';
import { useNavigation } from '@react-navigation/native';
import { useForm } from 'react-hook-form';
import { Auth } from 'aws-amplify';
import { useRoute } from '@react-navigation/native';

const EmailConfirmation = () => {
 
   const route = useRoute();
   
    const navigation = useNavigation();
    const {control , handleSubmit}= useForm(
      {defaultValues: {username : route?.params?.email, name: route?.params?.name, email : route?.params?.email,phone_number: route?.params?.phone_number } });
     
    const onConfirmPress= async data => {
      const {name,email,phone_number}=data;
      try {
        await Auth.confirmSignUp(data.username,data.code)
       
       
      navigation.navigate("Info",{email,name,phone_number});
    console.log(data);
      } catch (e) {
       Alert.alert('Oops',e.message);
        
      }
    
    
    
     
    }
  return (
    <View style= {styles.root}>
        <ReturnButton />
        <View 
        style={{
            flexDirection:'row',
            alignItems : 'baseline',
            
        }}>
        <Text style={{
        fontFamily: 'Montserrat-Bold',
        fontSize:35,
        color: '#647CFA',
    }}> . </Text>
      <Text style={{
        fontFamily: 'Montserrat-Bold',
        fontSize:20,
        color: '#000000',
    }}> Email Confirmation </Text>
   
        </View>
        <View style={styles.hairline} />
    
    <CustomInput
     txt ="Code" 
     name={"code" } 
    placeholder="code" 
    control={control}
    rules={{required: '*code is required'}}
     />
     
   
    <CustomButton text={"Confirm"} onPress={handleSubmit(onConfirmPress) }/>
   <View style={{
    flexDirection:'row',
    justifyContent: 'center',
    }}>
   <Text style={{
   fontFamily:'Montserrat-Regular',
   color: '#B8C4D8',
   fontSize : 12,

    }}>You didn't get the code ?</Text>
    <Pressable >
   <Text
    style={{
   fontFamily:'Montserrat-Medium',
   color: '#647CFA',
   fontSize : 13,
    }}> Resend </Text>
    </Pressable>
   </View>
   
    </View>
  )
}
const styles =StyleSheet.create({
    root :{
        flex: 1,
        backgroundColor : '#FFFFFF',
       padding:20 ,
       
    },
    hairline: {
        backgroundColor: '#FFD075',
        height: 0.5,
        width: 200,
        marginLeft: 20,
        marginBottom:40,
       
      },
      checkbox :{
        backgroundColor : '#FFFFFFF',
        width : '100%',
       padding: 5,
        flexDirection: 'row', 
        justifyContent:'flex-start',
    },
    Text: {
      color:'#647CFA' ,
      paddingBottom : 5,
      marginTop: 5,
      marginLeft:10,
      fontFamily: "Montserrat-Medium",
      fontSize : 12,

  },
  
})

export default EmailConfirmation