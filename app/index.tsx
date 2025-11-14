import { useRouter } from "expo-router"
import { MaterialCommunityIcons } from "expo-vector-icons"
import React, { useState } from 'react'
import { Modal, Pressable, Text, TextInput, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
const phoneNumberTypes = [{country:"India" , code:91},
    {country:"singapore" , code:65},
    {country:"UAE" , code:971},
    {country:"United States" , code:1},
    {country:"KSA" , code:966}
]
interface countrytype{
    country:string,
    code:number
}
const Index = () => {
    const [phoneNumber , setPhoneNumber] = useState<any | null>(null);
    const [selectedCountry , setSelectedCountry] = useState<countrytype>(phoneNumberTypes[0]);
    const [showdropdown , setShowdropdown] = useState<boolean>(false);
    const [isvalid , setIsValid] = useState(false);
    const router = useRouter();
    const handlePhoneNumber = (text:any)=>{
        
    setPhoneNumber(text);
    if(text>10){
        setIsValid(true);
    }
  
    }
  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="items-end px-5 ">
        <Pressable onPress={()=>router.push("/LocationAccess")} className="  border border-gray-150 w-20 py-2 rounded-lg justify-center items-center">
          <Text className="text-xl">Skip</Text>
        </Pressable>
      </View>
      <View className="w-full border border-gray-200 mt-5"></View>
      <View className="mt-6 ml-4">
        <Text className="text-4xl color-blue-200">📞</Text>
      </View>
      <Text className="text-2xl font-bold mt-4 ml-4">
        Enter your phone number
      </Text>
      <Text className="text-xl ml-4 mt-3 text-gray-600">
        We'll send you a test with a verification code{"\n"}Standard tariff may
        apply.
      </Text>
      <View className=" flex-row relative justify-center items-center">
        <View className="w-[90%] border border-gray-400  rounded-xl flex-row">
          <Pressable className="flex-row items-center ">
            <Text className="text-3xl py-4 ml-safe-or-2 ">
              +{selectedCountry.code}
            </Text>
            <Pressable onPress={() => setShowdropdown(!showdropdown)}>
              <MaterialCommunityIcons
                name="chevron-down"
                size={40}
              ></MaterialCommunityIcons>
            </Pressable>
            <View className="ml-2 border h-full border-gray-400  "></View>
          </Pressable>
          <TextInput
            className="px-5 text-lg"
            placeholder="Phone number"
            value={phoneNumber}
            keyboardType="decimal-pad"
            onChangeText={handlePhoneNumber}
          ></TextInput>
        </View>
      </View>
      <View className="mt-[420px] items-center px-2 ">
        <Text className="text-lg mb-4">
          By continuing, you agree to our T&C and Privacy policy
        </Text>
        <Pressable
          disabled={isvalid}
          className={`items-center justify-center rounded-xl  ${isvalid ? "bg-blue-700" : "bg-gray-200"}  w-full  py-6`}
        >
          <Text
            className={`text-xl ${isvalid ? "text-white" : "text-gray-400"} font-semibold`}
          >
            Continue
          </Text>
        </Pressable>
      </View>

      <Modal transparent={true} animationType="slide" visible={showdropdown}>
        <Pressable
          onPress={() => setShowdropdown(false)}
          className="flex-1 bg-black/40 justify-end"
        >
          <View className="bg-white rounded-t-2xl p-5 max-h-[50%]">
            <Text className="text-2xl font-bold">Select your country</Text>
            {phoneNumberTypes.map((item: any) => (
              <Pressable
                key={item.code}
                className="py-3 flex-row justify-between"
                onPress={() => {
                  setSelectedCountry(item);
                  setShowdropdown(false);
                }}
              >
                <Text className="text-lg">
                  {item.country} (+{item.code})
                </Text>
                <View className="w-5 h-5 rounded-full border justify-center items-center">
                { selectedCountry.code === item.code && <View className="w-3 h-3 bg-black rounded-full border"></View>}
                </View>
              </Pressable>
            ))}
          </View>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
}

export default Index
