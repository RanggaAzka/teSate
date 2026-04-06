import React from 'react'
import { TextInput, View } from 'react-native'

export default function CustomInput({
  placeholder,
  secure = false,
}: any) {
  return (
    <View
      style={{
        width: "100%",
        marginBottom: 12,
      }}
    >
      <TextInput
        placeholder={placeholder}
        secureTextEntry={secure}
        style={{
          backgroundColor: "#fff",
          padding: 14,
          borderRadius: 10,

          // shadow biar mirip desain
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
          elevation: 3,
        }}
      />
    </View>
  )
}