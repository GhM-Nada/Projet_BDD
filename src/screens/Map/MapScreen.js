import React from 'react'
import{useRef} from 'react';
import { StyleSheet, Text, View, Button ,Image,TouchableOpacity, FlatList} from 'react-native';
import Animated from 'react-native-reanimated';
import BottomSheet from 'react-native-bottomsheet-reanimated';
import ReturnButton from '../../components/ReturnButton';
import CallButton from '../../components/CallButton/CallButton';
import { useRoute } from '@react-navigation/native';
import { useNavigation } from '@react-navigation/native';
import MapboxGL from '@rnmapbox/maps';


MapboxGL.setWellKnownTileServer('Mapbox');

const tokenMapbox="ppk.eyJ1IjoibWdoYXJpY2giLCJhIjoiY2xjY2RzOGoxMDc3NzN4b2Vmc293dGJvdyJ9.EE46ugAXYrtF9LMS9ijg-g";
const defaultStyle = {
    version: 8,
    name: 'Land',
    sources: {
      map: {
        type: 'raster',
        tiles: ['https://a.tile.openstreetmap.org/{z}/{x}/{y}.png'],
        tileSize: 256,
        minzoom: 1,
        maxzoom: 19,
      },
    },
    layers: [
      {
        id: 'background',
        type: 'background',
        paint: {
          'background-color': '#f2efea',
        },
      },
      {
        id: 'map',
        type: 'raster',
        source: 'map',
        paint: {
          'raster-fade-duration': 100,
        },
      },
    ],
  };
 
 
MapboxGL.setAccessToken(tokenMapbox);

const MapScreen = () => {
  const navigation=useNavigation();
  const route = useRoute();
  const l= route?.params?.results;
 console.log(l);
 
  const renderLocations= (l)=> {
    return l.map((loc, locIndex) => {
     return (
       <MapboxGL.PointAnnotation
         key={`${locIndex}pointAnnotation`}
         id={`${locIndex}pointAnnotation`}
         coordinate={[loc[1],loc[2]]}
         
        >
          <MapboxGL.Callout title={loc[0]} />
        </MapboxGL.PointAnnotation>
        
      
     );
   });}
    const Sheet = React.useRef(null);
    const Item = ({ DateTime }) => (
      <View 
      style={{flexDirection:'row' ,
      backgroundColor: '#F0F3FF',
      marginHorizontal: 80,
      marginVertical: 8,
      borderRadius : 10,
   
        }}>
          <Image style={{
                marginTop: 13,
                marginLeft : 15,
                height: 20,
                width: 20,}}
                   source={require('../../../assets/images/position.png')}/>
       <Text style={{
                 flex: 1,
                 
                 color:'#000000' ,
                 maxWidth:250,
                 marginTop: 15,
                 marginLeft: 5,
                 marginBottom: 20,
                 fontFamily: "Montserrat-Medium",
                 fontSize : 13,
              }}> {DateTime}</Text>
               
            
      </View>
    );
    const renderItem = ({ item }) => (
      <Item DateTime={item[0]} />);
  return (
    <View style={styles.root} >
      <MapboxGL.MapView
      
     styleJSON={JSON.stringify(defaultStyle)}
     style={{flex: 1}}>
       <MapboxGL.Camera zoomLevel={12}
       centerCoordinate={[l[0][1],l[0][2]]}/>
     {renderLocations(l)
     }
     </MapboxGL.MapView>
      <View style={{margin: 17,}}>  
     <ReturnButton/>
   
     </View>
      <BottomSheet
          keyboardAware
          bottomSheerColor="#FFFFFF"
          ref={Sheet}
          initialPosition={'25%'} //200, 300
          snapPoints={['25%', '85%']}
          isBackDrop={false}
          isBackDropDismissByPress={false}
          isRoundBorderWithTipHeader={true}
         
         
          body={
            <View> 
              <View 
              style={{flexDirection:'row' ,
                }}>
                 
              <Image style={styles.image}
                   source={require('../../../assets/images/kidAvatar.png')}/>
              <Text style={styles.Text}> Gharich Meriem Nada </Text>
           
             
              <TouchableOpacity style={{alignContent: 'flex-end'}}>
              <CallButton/>
             </TouchableOpacity>
             </View>
             
             
           
               <FlatList
                      data={l}
                      renderItem={renderItem}
                      keyExtractor={item => item[0]}
                    />
            
                </View>
          }   />
         
    </View>
          
   
  )
}
const styles =StyleSheet.create({
    root :{
        flex: 1,
       // backgroundColor : '#C3C7EA',  
       
    },
    hairline: {
        backgroundColor: '#FFD075',
        height: 0.5,
        width: 200,
        marginLeft: 20,
        marginBottom:40,
       
      },
     
    Text: {
      flex: 1,
      color:'#647CFA' ,
      maxWidth:"60%",
      marginTop: 10,
      marginLeft: 5,
       paddingRight :18,
      fontFamily: "Montserrat-SemiBold",
      fontSize : 18,
   
  },
  image: {
   marginLeft : 10,
    height: 65,
    width: 65,
  },
  map: {
    flex: 1
  }
  
})
export default MapScreen