import React from 'react'
import { Text, TouchableOpacity } from 'react-native'

export default function ButtomCustom({
  title,
  onPress,
  bgColor = "#6cc04a",
}: any) {
  return (
     <TouchableOpacity
      onPress={onPress}
      style={{
        width: "100%",
        padding: 14,
        borderRadius: 10,
        alignItems: "center",
        marginBottom: 10,
        backgroundColor: bgColor,
      }}
    >
      <Text
        style={{
          color: "#fff",
          fontWeight: "600",
        }}
      >
        {title}
      </Text>
    </TouchableOpacity>
  )
}