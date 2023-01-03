import { View, Text } from 'react-native'
import React from 'react'
import { useRoute } from '@react-navigation/native';
const HomeParent = () => {
  const route = useRoute();
  const id = route?.params?.id;
  const name =route?.params?.name;
  const Nphone =route?.params?.Nphone;
  const address = route?.params?.address;
  const email =route?.params?.email;
  const gender = route?.params?.gender;
  return (
    <View>
        <Text
      style={{color:'#000000'}}>{name} </Text>
    </View>
  )
}

export default HomeParent