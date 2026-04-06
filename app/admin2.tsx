import { useRouter } from 'expo-router';
import React from 'react';
import { Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const WaitingScreen = () => {
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      <ScrollView contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 20 }}>
        
        {/* Header */}
        <View style={{ marginTop: 20, marginBottom: 40 }}>
          <Text style={{ fontSize: 28, fontWeight: 'bold', color: '#000' }}>
            Sore, Cak Awih
          </Text>
        </View>

        {/* Tab Kategori (Visual Saja) */}
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 }}>
          <View style={{ flex: 1, paddingVertical: 12, marginHorizontal: 5, borderRadius: 12, alignItems: 'center', backgroundColor: '#66bb6a' }}>
            <Text style={{ color: '#fff', fontWeight: 'bold' }}>Makanan</Text>
          </View>
          <View style={{ flex: 1, paddingVertical: 12, marginHorizontal: 5, borderRadius: 12, alignItems: 'center', backgroundColor: '#e8f5e9', borderWidth: 1, borderColor: '#e0e0e0' }}>
            <Text style={{ color: '#4caf50', fontWeight: 'bold' }}>Minuman</Text>
          </View>
          <View style={{ flex: 1, paddingVertical: 12, marginHorizontal: 5, borderRadius: 12, alignItems: 'center', backgroundColor: '#e8f5e9', borderWidth: 1, borderColor: '#e0e0e0' }}>
            <Text style={{ color: '#4caf50', fontWeight: 'bold' }}>Snack</Text>
          </View>
        </View>

        {/* Ilustrasi Tengah */}
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Image 
            source={require('../assets/images/orang.png')} // Ganti dengan path gambar Anda
            style={{ width: 300, height: 300 }}
            resizeMode="contain"
          />
        </View>

        {/* Tombol Back di Bawah */}
        <View style={{ marginBottom: 30 }}>
          <TouchableOpacity 
            onPress={() => router.back()}
            style={{
              backgroundColor: '#333',
              height: 60,
              borderRadius: 12,
              justifyContent: 'center',
              alignItems: 'center',
              // Shadow untuk efek timbul sesuai gambar
              elevation: 5,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.3,
              shadowRadius: 4,
            }}
          >
            <Text style={{ color: '#fff', fontSize: 18, fontWeight: 'bold' }}>
              Back
            </Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
};

export default WaitingScreen;