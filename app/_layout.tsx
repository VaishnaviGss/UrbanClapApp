import { Stack } from 'expo-router'
import React from 'react'
import { StyleSheet } from 'react-native'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import "./global.css"
const Layout = () => {
  return (
    <SafeAreaProvider>
 <Stack screenOptions={{
      headerShown:false
    }}/>
    </SafeAreaProvider>
   
  )
}

export default Layout

const styles = StyleSheet.create({})