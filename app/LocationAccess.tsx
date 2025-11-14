import * as Location from "expo-location"
import { MaterialCommunityIcons } from 'expo-vector-icons'
import React from 'react'
import { Alert, Linking, Pressable, StyleSheet, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const LocationAccess = async () => {
  const {status} =await Location.getForegroundPermissionsAsync();
  if(status ==="granted"){
    return;
  }
  const showAlert = ()=>{
    return new Promise((resolve)=>{
        Alert.alert("Location permissions" , "Permissons are required to get your location" ,[
          {
            text:"Open settings" ,onPress:()=>Linking.openSettings()
            
           
          },
          {text:"Cancel" , style:"cancel"}

        ])
    })
  }
  const requestLocation = async ()=>{
    const {status} =await Location.requestForegroundPermissionsAsync();
    if(status === "granted"){
      return;
    }else{

    }
  }

  return (
    <SafeAreaView className='flex-1'>
      <View className='ml-4'>
        <MaterialCommunityIcons
          name="arrow-left"
          size={30}
        ></MaterialCommunityIcons>
      </View>
      <View className='flex-1 items-center justify-center'><Text>pin</Text></View>
      <View className='flex-1  justify-end items-center'>
        <Text className='text-2xl '>Where do you want your service?</Text>
        <Pressable className=''>
          <Text>At my current location</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

export default LocationAccess

const styles = StyleSheet.create({})