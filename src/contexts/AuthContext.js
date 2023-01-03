import { View, Text } from 'react-native';
import React,{ Children, createContext , useState,useEffect}  from 'react';
import { Auth } from 'aws-amplify';
const AuthContext =createContext({});
const AuthContextProvider = ({Children}) => {
   const [authUser , setAuthUser]=useState(null);
   const [dbUser , setDbUser]=useState(null);
   useEffect(()=>{
    try {
        Auth.currentAuthenticatedUser({bypassCache: true}).then(setAuthUser);
    } catch (e) {
        console.log(e.message);
    }
   
   },[]);
   console.log(authUser);
  return (
      
       <AuthContext.Provider value={{dbUser,authUser}}>
         {Children}
       </AuthContext.Provider>

  )
}

export default AuthContextProvider