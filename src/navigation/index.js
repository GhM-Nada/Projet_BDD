
import React from 'react'
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SignUp from '../screens/SignUp/SignUp';
import Info from '../screens/Info/Info';
import EmailConfirmation from '../screens/EmailConfirmation';
import HomeKid from '../screens/HomeKid/HomeKid';
import HomeParent from '../screens/HomeParent/HomeParent';
import SignIn from '../screens/SignIn/SignIn';
import MapScreen from '../screens/Map/MapScreen';
import SearchScreen from '../screens/SearchScreen/SearchScreen';
const Stack = createNativeStackNavigator();
const  Navigation = () => {
  return (
   <NavigationContainer>   
        <Stack.Navigator screenOptions={{headerShown: false}}>
        <Stack.Screen name="Search" component={SearchScreen}/>
        <Stack.Screen name="Map" component={MapScreen}/>
        <Stack.Screen name="SignIn" component={SignIn}/>
        <Stack.Screen name="SignUp" component={SignUp}/>
        <Stack.Screen name="EmailConfirmation" component={EmailConfirmation}/>
        <Stack.Screen name="Info" component={Info}/>
        <Stack.Screen name="HomeKid" component={HomeKid}/>
        <Stack.Screen name="HomeParent" component={HomeParent}/>
     
           
            
        </Stack.Navigator>  
  </NavigationContainer> 
  )
}

export default Navigation
//<Stack.Screen name="SignIn" component={SignIn}/>
//<Stack.Screen name="SignUp" component={SignUp}/>
//<Stack.Screen name="EmailConfirmation" component={EmailConfirmation}/>
//<Stack.Screen name="Info" component={Info}/>
//<Stack.Screen name="HomeKid" component={HomeKid}/>
//<Stack.Screen name="HomeParent" component={HomeParent}/>