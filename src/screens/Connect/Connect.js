import { React,useState} from 'react';

import { useRoute } from '@react-navigation/native';

import{
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,Modal,Image,
} from 'react-native';


import CustomButtonL from '../../components/CustomButtonL/CustomButtonL';
import ReturnButton from '../../components/ReturnButton/ReturnButton';
import { RNCamera } from 'react-native-camera';
import QRCodeScanner from 'react-native-qrcode-scanner';
import {Amplify} from 'aws-amplify';
import config from './src/aws-exports';

import { DataStore } from '@aws-amplify/datastore';
import { Kid } from '../../models';
import { NavigationContainer } from '@react-navigation/native';
import { NavigationActions } from 'react-navigation';



/************ ConnectPage **********/

const Connect =()=>{

     const route = useRoute();
     const kidid = route.params?.id;
     const kidname = route.param?.name;
    
    //const kidname = 'test'; 
    
   const id = '74e1d06d-83d0-4413-a61a-88da2d67ac73';

   const [Modalopen,setModalopen] = useState(false);
   const [scan,setScan] = useState(false);
   const [result,setResult] = useState();
   

   onSuccess = (e) =>{
    setResult(e.data)
    console.log(e.data);
    setScan(false)
    
   }
  
   startScan = () =>{
   setScan(true)
   setResult
  
   }

   const LinkparentKid = async data =>{
   
    const kid =  DataStore.query(Kid,kidid);

    console.log(kid.parentID);
   await DataStore.save(Kid.copyOf(kid, kid => {
  // Update the values on {item} variable to update DataStore entry
    kid.parentID=result;
    }));


   }
   return(
   <SafeAreaView style={styles.container} > 
   <Modal visible={Modalopen}   transparent={true} >
           <SafeAreaView style={{backgroundColor:"#CDCED6aa",
             flex:1 ,
             justifyContent : 'center',
              
            }} >
          <View style={{backgroundColor:"#ffffff", 
            
            margin:'4%',
            padding:'5%',
            height:'70%',
            width:'90%',
            borderRadius:20,
            }}>

            <ReturnButton onPress={()=>{setModalopen(false);
            ()=>setScan(false)} }/>
           <View 
             style={{
             flexDirection:'row',
             alignItems : 'baseline',
             
            }}>
            <Text style={{
             
              fontSize:35,
              color: '#647CFA',
              marginLeft:'9.5%',
              marginTop:'-10%',
            }}> . </Text>
            <Text style={{
             
             fontSize:22,
             color: '#000000',
             fontFamily:'Montserrat-Bold'
            }}> Scan the QR code </Text>
           </View>
           <Text 
             style={{
               marginLeft:'20%',
              color:"#A4A9D8",
              fontSize:13,
              fontFamily:'Montserrat-Medium'
            }}>Scan the Qr code from the parent’s device .</Text>
               <View style={{
                flex:1
                
               }}>
               
               <QRCodeScanner 
               id='QR'
               containerStyle={{marginTop:'-15%'}}
               cameraStyle={{height:'50%',marginTop:'30%',width:'70%',alignSelf:'center',justifyContent:'center'
                 }}
                 reactivate={scan}
                 showMarker={true}
                  ref = {(node)=> {this.scanner = node;}}
                  onRead={this.onSuccess} 
              
               />
               </View>
            
               <View
                style={{
                  flex:0.25,
                  top:'5%',
                  width:'30%',
                  height:'20%'
                }}>
                  <CustomButtonL
                  text={"Confirm"} onPress={()=>{LinkparentKid,setModalopen(false);}
              }
                   />

                 
               <Text>{result}</Text>
                </View> 
               
          </View>
        </SafeAreaView> 
     </Modal>
    <View 
    style={{
        flex : 1 ,
        backgroundColor:'white',
    }}>
    <Image
      source={require("../../../assets/images/Vector2.png")}
  
          style={{
            bottom:'12%',
      }}
    />

      <View   
          style={{ 
            flex : 0.75, 
            width:'92%',
            left:'4%',
            bottom:'40%',
            borderRadius: 10  ,
            overflow:'hidden',   
            backgroundColor:'#91A6F5' ,
         }}>

<View 
 style={{
   flexDirection:'row',
   
            
  }}>

<Image source={require("../../../assets/images/avatar.png")}
      style={{
        bottom:'-1%',
        left :'16%',
        width:'30%',
        height:'260%'
        
      }}
/>

<Text
 style={{
 right:'-40%',
 bottom:'-11%',
 fontSize:25,
 fontFamily:'Montserrat-Bold',
 color:'white',
 }}
>{kidname}</Text>

            </View>

          
            
      </View>
 </View>
  
  
 <View
   style ={{
       flex :1,
       backgroundColor:'white'
       
       
    }}>
      
      
   <Image source={require("../../../assets/images/connectdevice.png")}
      style={{
        bottom:'20%',
        left :'2%',
        height:'120%',
        width:'90%'
      }}
    />
    
  </View>
     
    <View 
      style =
       {{flex:1,
        backgroundColor:'white'
      }}
      >
        

        <CustomButtonL
        text={"Connect Device"} 
        onPress={()=>setModalopen(true) }
       />
        
       
       
     <Image source={require("../../../assets/images/Vector1.png")}
     style={{
      left : '60%',
      bottom: '35%'    
        }}
      />
    </View>
</SafeAreaView>

  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,

    backgroundColor: '#fff',
   
    paddingTop : Platform.OS ==="android" ? StatusBar.currentHeight : 0

  },

});
export default Connect;
