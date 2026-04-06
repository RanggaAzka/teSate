import { Feather, MaterialIcons } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const InformasiScreen = () => {
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      {/* Konfigurasi Header Expo Router */}
      <Stack.Screen options={{ headerShown: false }} />

      {/* Custom Header */}
      <View style={{ 
        flexDirection: 'row', 
        alignItems: 'center', 
        paddingHorizontal: 20, 
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0'
      }}>
        <TouchableOpacity onPress={() => router.back()} style={{ padding: 5 }}>
          <Feather name="arrow-left" size={24} color="#666" />
        </TouchableOpacity>
        
        <View style={{ flex: 1, alignItems: 'center', marginRight: 34 }}> 
          <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#555' }}>
            Notifikasi
          </Text>
        </View>
      </View>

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
          Belum ada Notifikasi Bang
        </Text>

      </View>
    </SafeAreaView>
  );
};

export default InformasiScreen;