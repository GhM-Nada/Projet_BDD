import { View,StyleSheet, Text ,text, useWindowDimensions,Image,Alert} from 'react-native'
import React,{useState}  from 'react'
import CustomInput from '../../components/customInput/CustomInput'
import CustomButton from '../../components/CustomButton/CustomButton'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import CustomCheckbox from '../../components/CustomCheckbox'
import { useForm} from 'react-hook-form';
import { useRoute } from '@react-navigation/native';
import { useNavigation } from '@react-navigation/native';
import { DataStore } from '@aws-amplify/datastore';
import {Kid} from '../../models'
import { Parent } from '../../models';
const Info= () => {
  const route = useRoute();
  const [male , setMale]=useState(false);
  const [female , setFemale]=useState(false);
  const [kid , setKid]=useState();
  const [parent, setParent]=useState(false);
  const navigation=useNavigation();
  const {control , handleSubmit}= useForm(
    {defaultValues: {email: route?.params?.email, name : route?.params?.name , phone_number : route?.params?.phone_number } });
  
 const Continue= async data=>{
  const {email,name,phone_number, city,country,state}=data;
  try {
    if(parent){
     const p= await DataStore.save(
        new Parent({
         name: name,
        email: email,
        Nphone: phone_number,
        gender: male,
       address: [country,,state,city],
       categorie: true,
       
      })
    );
    const id = p.id;
    const Nphone =p.Nphone;
    const address = p.address;
    const gender = p.gender;
    navigation.navigate("HomeParent",{id,name,Nphone,address,email,gender});
    }
    else{
    const k = await DataStore.save(
        new Kid({
       name: name,
        email: email,
        Nphone: phone_number,
        parentID: "noparent",
        gender: male,
       address: [country,city,state],
       categorie: false,
       
      }));
      const id = k.id;
      const Nphone =k.Nphone;
      const address = k.address;
      const gender = k.gender;
      const parentID = k.parentID;
      navigation.navigate("HomeKid",{id,name,Nphone,address,email,gender,parentID});
    }
    
  } catch (e) {
    Alert.alert('Oops',e.message);
  }
 
  

 }
  return (
    <View style= {styles.root}>
       <View style={{margin:10,}}></View>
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
        fontSize:19,
        color: '#000000',
    }}> Personal information </Text>
    </View>
    
        
        <View style={styles.hairline} />

        <Text style={{
   fontFamily:'Montserrat-Regular',
   color: '#B8C4D8',
   fontSize : 11,
   marginLeft: 20,

    }}>Add some additional information to your
   </Text>
   <Text style={{
   fontFamily:'Montserrat-Regular',
   color: '#B8C4D8',
   fontSize : 11,
   marginLeft: 20,
   marginBottom : 20,

    }}> account .
   </Text>
   <KeyboardAwareScrollView>
   <Text style={styles.Text}> Categorie  </Text>
    <View style={styles.checkbox}>
    { kid && (<CustomCheckbox
    txt="Parent"
    checked={parent}
    setChecked={()=>setParent(false)}
      
 />)}
 { !kid && (<CustomCheckbox
    txt="Parent"
    checked={parent}
    setChecked={()=>setParent(!parent)}
      
 />)}
    { parent && (<CustomCheckbox
    txt="Kid"
    checked={kid}
    setChecked={()=>setKid(false)}
      
 />)}
 { !parent && (<CustomCheckbox
    txt="Kid"
    checked={kid}
    setChecked={()=>setKid(!kid)}
      
 />)} 
     </View>
   <CustomInput
     txt ="Country" 
     name={"country" } 
    placeholder="Add your Country" 
    control={control}
     />
       <CustomInput
     txt ="State" 
     name={"state" } 
    placeholder="Add your State (Willaya)" 
    control={control}
     />
       <CustomInput
     txt ="City" 
     name={"city" } 
    placeholder="Add your City" 
    control={control}
     />
     <Text style={styles.Text}> Gender  </Text>
     <View style={styles.checkbox}>
     

{ female && (<CustomCheckbox
    txt="Male"
    checked={male}
    setChecked={()=>setMale(false)}
      
 />)}
 { !female && (<CustomCheckbox
    txt="Male"
    checked={male}
    setChecked={()=>setMale(!male)}
      
 />)}
    { male && (<CustomCheckbox
    txt="Female"
    checked={female}
    setChecked={()=>setFemale(false)}
      
 />)}
 { !male && (<CustomCheckbox
    txt="Female"
    checked={female}
    setChecked={()=>setFemale(!female)}
      
 />)}
   </View> 
   
   <View style={{margin:10,}}></View>
    <CustomButton text={"Continue"} 
    onPress={handleSubmit(Continue)}/>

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
        width: 230,
        marginLeft: 20,
        marginBottom:10,
       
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
export default Info