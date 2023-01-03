'use strict';

import {
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  View
} from 'react-native';
import React, { Component,useEffect } from 'react';

import { Amplify } from 'aws-amplify';
import config from './src/aws-exports';
import Navigation from './src/navigation';
import AuthContextProvider from './src/contexts/AuthContext';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import SplashScreen from 'react-native-splash-screen';
import { useNavigation } from '@react-navigation/native';
const instructions = Platform.select({}); // 2
Amplify.configure(config);

const App = () =>{
  const navigation=useNavigation();
  useEffect(()=>{
    SplashScreen.hide();
    },[])

    setTimeout(() => {
      navigation.navigate("SignIn");
      console.log("hello the world");
     }, 5000);

  return(
    <SafeAreaView style= { styles.root}>
     <GestureHandlerRootView style={{ flex: 1 }}>
     <ImageBackground source={require('./assets/images/pageaftersplash.png')}
        style={styles.image}
        
       ></ImageBackground> 
      <Navigation/>
     </GestureHandlerRootView> 
    
    
    </SafeAreaView>
   
  )
}

const styles = StyleSheet.create({ 
  root: {
    flex: 1,
    backgroundColor : '#FFFFFFF',
  },
  image :{
    flex : 1,
    justifyContent : "center",
    resizeMode:"cover",

},

 }); 
export default App ;