'use strict';

import {
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  View
} from 'react-native';
import React, { Component } from 'react';

import { Amplify } from 'aws-amplify';
import config from './src/aws-exports';
import Navigation from './src/navigation';
import AuthContextProvider from './src/contexts/AuthContext';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
const instructions = Platform.select({}); // 2
Amplify.configure(config);
const App = () =>{
  return(
    
    <SafeAreaView style= { styles.root}>
     <GestureHandlerRootView style={{ flex: 1 }}>
 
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

 }); 
export default App ;