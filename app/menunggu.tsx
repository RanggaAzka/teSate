import { Feather } from '@expo/vector-icons';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const StrukBayar = () => {
  const router = useRouter();
  const params = useLocalSearchParams();

  // Menangkap data secara dinamis
  const itemName = params.title || "Menu";
  const itemQty = Number(params.qty || 0);
  const itemPrice = Number(params.price || 0);
  
  // Perhitungan Biaya
  const totalItemPrice = itemPrice * itemQty;
  const appFee = 2000;
  const deliveryFee = 5000;
  const grandTotal = totalItemPrice + appFee + deliveryFee;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      <Stack.Screen options={{ headerShown: false }} />

      {/* Header Navigation */}
      <View style={{ 
        flexDirection: 'row', 
        justifyContent: 'space-between', 
        paddingHorizontal: 20, 
        paddingVertical: 15, 
        alignItems: 'center' 
      }}>
        <TouchableOpacity onPress={() => router.back()}>
          <Feather name="arrow-left" size={28} color="black" />
        </TouchableOpacity>
        <Feather name="search" size={26} color="black" />
      </View>

      <ScrollView contentContainerStyle={{ alignItems: 'center', paddingHorizontal: 25, paddingBottom: 40 }}>
        
        {/* Ilustrasi Menunggu */}
        <Image 
          source={require("../assets/images/waktu.png")} 
          style={{ width: 220, height: 220, marginTop: 20 }}
          resizeMode="contain"
        />

        {/* Status Pesanan */}
        <Text style={{ fontSize: 32, fontWeight: 'bold', marginTop: 20, color: '#000', textAlign: 'center' }}>
          Tunggu lho...
        </Text>
        <Text style={{ fontSize: 20, fontWeight: '500', marginTop: 5, color: '#000', textAlign: 'center' }}>
          Pesanan Kamu lagi diproses
        </Text>
        <Text style={{ fontSize: 14, color: '#666', marginTop: 10, textAlign: 'center', paddingHorizontal: 20 }}>
          Tunggu aja depan rumah nanti juga sampe kok
        </Text>

        {/* Detail Struk */}
        <View style={{ width: '100%', marginTop: 50 }}>
          <Text style={{ fontSize: 26, fontWeight: 'bold', marginBottom: 20, color: '#000' }}>
            Pesanan Kamu
          </Text>

          {/* Baris Item Dinamis */}
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 }}>
            <Text style={{ fontSize: 16, color: '#333', flex: 1 }}>{itemQty}x {itemName}</Text>
            <Text style={{ fontSize: 16, color: '#333', fontWeight: 'bold' }}>
              Rp {totalItemPrice.toLocaleString('id-ID')}
            </Text>
          </View>

          {/* Biaya Statis */}
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 }}>
            <Text style={{ fontSize: 16, color: '#333' }}>Biaya Aplikasi</Text>
            <Text style={{ fontSize: 16, color: '#333', fontWeight: 'bold' }}>Rp 2.000</Text>
          </View>

          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 }}>
            <Text style={{ fontSize: 16, color: '#333' }}>Biaya Pesan Antar</Text>
            <Text style={{ fontSize: 16, color: '#333', fontWeight: 'bold' }}>Rp 5.000</Text>
          </View>

          {/* Divider */}
          <View style={{ borderBottomWidth: 1.5, borderColor: '#000', marginVertical: 15 }} />

          {/* Grand Total */}
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#000' }}>Total Biaya</Text>
            <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#000' }}>
              Rp {grandTotal.toLocaleString('id-ID')}
            </Text>
          </View>
        </View>

        {/* Tombol Home - Menggunakan replace agar user tidak bisa back ke struk lagi */}
        <TouchableOpacity 
          onPress={() => router.replace('/')} 
          style={{
            backgroundColor: '#333',
            paddingVertical: 18,
            width: '100%',
            borderRadius: 15,
            marginTop: 50,
            alignItems: 'center',
            elevation: 3
          }}
        >
          <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>Kembali ke Beranda</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
};

export default StrukBayar;