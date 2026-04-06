import { MaterialIcons } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import React from 'react';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const InformasiScreen = () => {
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      {/* Konfigurasi Header Expo Router */}
      <Stack.Screen options={{ headerShown: false }} />

      {/* Konten Utama (Empty State) */}
      <View style={{ 
        flex: 1, 
        justifyContent: 'center', 
        alignItems: 'center', 
        paddingHorizontal: 40 
      }}>
        
        {/* Ikon Bulat Abu-abu dengan Tanda Seru */}
        <View style={{ 
          width: 120, 
          height: 120, 
          borderRadius: 60, 
          borderWidth: 8, 
          borderColor: '#ccc', 
          justifyContent: 'center', 
          alignItems: 'center',
          marginBottom: 30
        }}>
          <MaterialIcons name="priority-high" size={70} color="#ccc" />
        </View>

        {/* Teks Keterangan */}
        <Text style={{ 
          fontSize: 18, 
          color: '#888', 
          fontWeight: '500',
          textAlign: 'center' 
        }}>
          Belum ada barang Bang
        </Text>
      </View>
    </SafeAreaView>
  );
};

export default InformasiScreen;