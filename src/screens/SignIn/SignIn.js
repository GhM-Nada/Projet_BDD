import { View,StyleSheet, Text ,text, useWindowDimensions,Image, Alert, Pressable} from 'react-native';
import React,{useState}  from 'react';
import CustomInput from '../../components/customInput/CustomInput';
import CustomButton from '../../components/CustomButton/CustomButton';
import GoogleButton from '../../components/GoogleButton/GoogleButton';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { useNavigation } from '@react-navigation/native';
import { useForm,Controller } from 'react-hook-form';
import { Auth ,DataStore} from 'aws-amplify';
import { Parent } from '../../models';
import { Kid } from '../../models';
const SignIn = () => {
    const {height}= useWindowDimensions();
    const navigation=useNavigation();
    const {control , handleSubmit}=useForm();
    const [loading , setLoading]=useState(false);
     
    const onSignInPressed = async data => {
      if(loading){
        return;
      }
      setLoading(true);
      try {

       const r =await Auth.signIn(data.email,data.password);
       const parents= await DataStore.query(Parent,(parent) => parent.email.eq(data.email));
       const kids= await DataStore.query(Kid,(kid) => kid.email.eq(data.email));
      
       
       if(parents.length!=0)
       {
       
        const id =parents[0].id;
        const name =parents[0].name;
        const Nphone =parents[0].Nphone;
        const address = parents[0].address;
        const email =parents[0].email;
        const gender = parents[0].gender;
     
         navigation.navigate("HomeParent",{id,name,Nphone,address,email,gender});}
       
       
        if(kids.length!=0)
       {
        const id =kids[0].id;
        const name =kids[0].name;
        const Nphone =kids[0].Nphone;
        const address = kids[0].address;
        const email =kids[0].email;
        const gender = kids[0].gender;
        const parentID = kids[0].parentID;
        
         navigation.navigate("HomeKid",{id,name,Nphone,address,email,gender,parentID});}
       
         
      
      }
      catch (e) {
        Alert.alert('Ooups !',e.message)
        
      }
   
     }
     
  return (
   
    <View style= {styles.root}>
         <KeyboardAwareScrollView>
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
    }}> Welcome back ! </Text>
   
        </View>
        <View style={styles.hairline} />
        <Text style={{
   fontFamily:'Montserrat-Regular',
   color: '#B8C4D8',
   fontSize : 11,
   marginLeft: 20,

    }}>We are happy to see you again. To use your 
   </Text>
   <Text style={{
   fontFamily:'Montserrat-Regular',
   color: '#B8C4D8',
   fontSize : 11,
   marginLeft: 20,
   marginBottom : 40,

    }}>account you should log in. </Text>
     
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
 <Text style={{
   fontFamily:'Montserrat-Regular',
   color: '#B8C4D8',
   fontSize : 11,
   marginLeft: 10,}}>Forget password ?</Text>
    <CustomButton text={loading? "Loading ..." :"Log in"} onPress={handleSubmit(onSignInPressed) }/>
    <View style={{flexDirection:'row' ,alignItems: 'baseline'}}>
      <View style={{ backgroundColor: '#B8C4D8',
        height: 0.5,
        width: 75,
        marginLeft: 20,
        marginBottom:20,
        marginTop:40,}}>
      </View >
      <Text style={{ fontFamily:'Montserrat-Regular',
   color: '#B8C4D8',
   fontSize : 11,
   marginLeft: 10,}}>Sign in with Google</Text>
      <View style={{ backgroundColor: '#B8C4D8',
        height: 0.5,
        width: 75,
        marginLeft: 10,
        marginBottom:20,}}>
      </View>
    </View>
   
   <GoogleButton />
   <View style={{
    flexDirection:'row',
    justifyContent: 'center',
    }}>
   <Text style={{
   fontFamily:'Montserrat-Regular',
   color: '#B8C4D8',
   fontSize : 12,

    }}>You don't have an account ?</Text>
     <Pressable 
    onPress={()=> navigation.navigate("SignUp")}
   >
   <Text
  
    style={{
   fontFamily:'Montserrat-Medium',
   color: '#647CFA',
   fontSize : 13,
    }}> Sign up </Text>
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
        marginBottom:20,
       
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
export default SignIn