import React, { useState, useEffect } from 'react';
import {
    SafeAreaView,
    StyleSheet,
    Text,
    View,
    Image,
    useWindowDimensions,
    TextInput,
    Alert,
} from 'react-native';

import CustomInputS from '../../components/CustomInputS';

import search from '../../../assets/images/search.png';
import SearchButton from '../../components/SearchButton';
import NavigationBar from '../../components/NavigationBar/NavigationBar';
import { useNavigation } from '@react-navigation/native';
import { useForm, Controller } from 'react-hook-form';
import { DataStore } from 'aws-amplify';
import { Kid, Location } from '../../models'
import { useRoute } from '@react-navigation/native';
import '@azure/core-asynciterator-polyfill';
import CustomButton from '../../components/CustomButton';



const SearchScreen = () => {



    const { height } = useWindowDimensions();
    const route = useRoute();
    const navigation = useNavigation();
    const { control, handleSubmit, formState: { errors } } = useForm();
   // const kidid = route.params?.id;
 //  const kidname = route.param?.name;

    //const kidname = 'test';
    const kidid = '74e1d06d-83d0-4413-a61a-88da2d67ac73';

    let results = [];
    const onSearchPressed = async data => {
        try {

            const locations = await DataStore.query(Location, (location) => location.kidID.eq(kidid));

            const dateStart = data.annee + '-' + data.mois + '-' + data.jour + 'T' + data.heure1 + ':00.000Z';
            const dateEnd = data.annee + '-' + data.mois + '-' + data.jour + 'T' + data.heure2 + ':00.000Z';
                 let j =0;
            for (let i = 0; i < locations.length; i++) {

                if (locations[i].Datetime == dateStart) {  results[j]= [locations[i].Datetime, locations[i].position[0],locations[i].position[1]];   j++; }
                else {
                    if ((locations[i].Datetime > dateStart) && (locations[i].Datetime < dateEnd)) {
                        results[j] = [locations[i].Datetime, locations[i].position[0],locations[i].position[1]];
                          j++;
                    } else {
                        if (locations[i].Datetime == dateEnd) {
                            results[j] = [locations[i].Datetime, locations[i].position[0],locations[i].position[1]];
                            j++;
                        }
                    }
                }
            }
           console.log(results);
            //console.log((results[0])[0]);
            if(results.length==0){
                Alert.alert('No location in this Time')
            }else{navigation.navigate("Map", { results:results  });}
            
        }
        catch (e) {
            Alert.alert('Error', e.message)
            //throw e;
        }
    }

    return (
        <View style={styles.root}>
            <View style={styles.container}>
                <Image source={require('../../../assets/images/profilHeader.png')} style={styles.profilHeader} resizeMode='contain'></Image>
                <Image source={require('../../../assets/images/kidAvatar.png')} style={styles.avatar} resizeMode='center'></Image>
                <Text style={styles.kidName}>Gharich Meriem Nada </Text>
            </View>
            <View 
        style={{
            flexDirection:'row',
            alignItems : 'baseline',
            
        }}>
        <Text style={{
            marginTop: 15,
        fontFamily: 'Montserrat-Bold',
        fontSize:35,
        color: '#647CFA',
        marginLeft: 15,
                      }}> . </Text>
      <Text style={{
        fontFamily: 'Montserrat-Bold',
        fontSize:22,
        marginBottom: 30,
        color: '#000000',
                   }}> History Search</Text>
   
        </View>
            

            <View style={styles.calendar}>
                <Image source={require('../../../assets/images/calendar.png')} style={{height: 18, width: 18}}></Image>
                <Text style={{ fontFamily: "Montserrat-Medium", fontSize: 14, color: '#647CFA', marginLeft: 6 }} >Date</Text>
            </View>


            <View style={styles.dateContainer}>
                <CustomInputS name='jour' placeholder={'jj'} control={control} rules={{ required: '*Day required', maxLength: { value: 2, message: '2 caract--ers' } }} />
                <Text style={{ fontFamily: 'Montserrat-Bold', fontSize: 12, color: '#647CFA', marginHorizontal: 5 , marginTop:15}} >_</Text>
                <CustomInputS name='mois' placeholder={'mm'} control={control} rules={{ required: '*Month required', maxLength: { value: 2, message: '2 caract--ers' } }} />
                <Text style={{ fontFamily: 'Montserrat-Bold', fontSize: 12, color: '#647CFA', marginHorizontal: 5 , marginTop:15}} >_</Text>
                <CustomInputS name='annee' placeholder={'aaaa'} control={control} rules={{ required: '*Year required', maxLength: { value: 4, message: '4 caract--ers' } }} />
            </View>

            <View style={styles.sandTimer}>
                <Image source={require('../../../assets/images/SandTimer.png')} style={{height: 18, width: 18}}></Image>
                <Text style={{ fontFamily: "Montserrat-Medium", fontSize: 14, color: '#647CFA', marginLeft: 6 }} >Time</Text>
            </View>
            <View style={{flexDirection: 'row'}}>
            <Text style={{ fontFamily: 'Montserrat-Regular', fontSize: 12, color: '#647CFA', marginLeft: 45 , marginTop: 10,}} >From :  </Text>
            <Text style={{ fontFamily: 'Montserrat-Regular', fontSize: 12, color: '#647CFA', marginLeft: 65 , marginTop: 10,}} >To :  </Text>
            </View>
            <View style={styles.timeContainer}>
            
                <CustomInputS name='heure1' placeholder={'00:00'} control={control} rules={{ required: 'Time required', maxLength: 5 }} />
                <Text style={{ fontFamily: 'Montserrat-Bold', fontSize: 12, color: '#647CFA', marginLeft: 15 , marginTop:15, marginRight:10,}} >_ </Text>
                <CustomInputS name='heure2' placeholder={'00:00'} control={control} rules={{ required: 'Time required', maxLength: 5 }} />
            </View>
              
                <SearchButton text={"Search"} icon={search} onPress={handleSubmit(onSearchPressed)} />
             <View style={{alignItems: 'flex-end'}}>
           
            </View>
        </View>

    );
};

const styles = StyleSheet.create({
    root: {
        backgroundColor: 'white',
        flex: 1,
       flexDirection: 'column'
       
    },
    profilHeader: {
        position: 'absolute',
         top: '-20%',
       marginHorizontal: 15,
        width: '100%',
       
    },
    avatar: {   
       alignSelf: 'flex-start',
       marginVertical: '8%',
       marginHorizontal: 10,
        width: 60,
        height: 60,
    },
    container: {
       
        paddingHorizontal: 15,
        paddingBottom: 30,
       flexDirection: 'row'

    },
    dateContainer: {
        flexDirection: 'row',
       marginLeft: 35,
      
      
    },
    timeContainer: {
        flexDirection: 'row',
      
        marginLeft: 35,
       
    },
    kidName: { 
        fontSize: 18,
        marginVertical:'10%' ,
        color:"#FFFFFF" ,
        fontFamily: "Montserrat-Medium",
        maxWidth:200, 
    },
   
    calendar: {
        flexDirection: 'row',
         marginLeft: 40,
       

    },
    sandTimer: {
       
        flexDirection: 'row',
        marginLeft: 40,
      
    },
   
});

export default SearchScreen;
