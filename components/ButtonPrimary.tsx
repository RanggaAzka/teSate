import React from 'react'
import { Text, TouchableOpacity, View } from 'react-native'

export default function ButtonPrimary({ title, color }: any) {
    return (
        <View>
            <TouchableOpacity style={{ backgroundColor: color, padding: 20, borderRadius: 5 }}>
                <Text>{title}</Text>
            </TouchableOpacity>
        </View>
    )
}