import { View,StyleSheet, Text ,text, useWindowDimensions,Image, Alert,Pressable} from 'react-native';
import React,{useState}  from 'react';
import CustomInput from '../../components/customInput/CustomInput';
import CustomButton from '../../components/CustomButton/CustomButton';
import GoogleButton from '../../components/GoogleButton/GoogleButton';
import ReturnButton from '../../components/ReturnButton';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { useNavigation } from '@react-navigation/native';
import { useForm,Controller } from 'react-hook-form';
import { Auth } from 'aws-amplify';
const SignUp = () => {
    const {height}= useWindowDimensions();
   
    const navigation=useNavigation();
    const {control , handleSubmit}=useForm();
    
    const onSignUpPressed = async data => {
      const {username ,name , email , password ,phone_number}=data;
      try {
       const response= await Auth.signUp({
          username : email,
          email,
          password,
          attributes:{name,phone_number}
        }
        )
      navigation.navigate("EmailConfirmation", {name,email,phone_number});
    }
      catch (e) {
        Alert.alert('Oops',e.message);
        
      } }
     
  return (
    <View style= {styles.root}>
     
        <ReturnButton/>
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
        fontSize:22,
        color: '#000000',
    }}> Create account </Text>
   
        </View>
        <View style={styles.hairline} />
        <KeyboardAwareScrollView>
    <CustomInput
     txt ="Full name" 
     name={"name" } 
    placeholder="Full name" 
    control={control}
     icon={require('../../../assets/images/User.png')}
     rules={{required: '* Full name is required'}}
     />
     
    <CustomInput 
    txt ="E-mail" 
    name={"email"}
    control={control}
    placeholder="exemple@gmail.com" 
    icon={require('../../../assets/images/email.png')}
    rules={{required:  '* E-mail name is required'}}
    />

    <CustomInput 
    txt ="Password" 
    placeholder="• • • • • • •" 
    name={"password" }
    control={control}
    secureTextEntry={true}
    icon={require('../../../assets/images/Password.png')} 
    rules={{required:  '* Password is required' , 
    minLength: {value :8 , message:'Password should be at least 8 characters'}}}
    />

     <CustomInput 
    txt =" Phone Number" 
    placeholder="0000000000" 
    name={"phone_number" }
    control={control} 
    icon={require('../../../assets/images/Phone.png')} 
    rules={{required:  '* Phone Number is required'}}

    />
    
  
    <CustomButton text={"Sign up"} onPress={handleSubmit(onSignUpPressed) }/>
   <GoogleButton />
   <View style={{
    flexDirection:'row',
    justifyContent: 'center',
    }}>
   <Text style={{
   fontFamily:'Montserrat-Regular',
   color: '#B8C4D8',
   fontSize : 12,

    }}>You already have an account ?</Text>
    <Pressable onPress={()=> navigation.navigate("SignIn")}>
   <Text
  
    style={{
   fontFamily:'Montserrat-Medium',
   color: '#647CFA',
   fontSize : 13,
    }}> Sign in </Text>
    </Pressable>
   </View>
   </KeyboardAwareScrollView>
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
export default SignUp