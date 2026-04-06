import { Feather, FontAwesome5, MaterialCommunityIcons } from '@expo/vector-icons';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const CheckoutScreen = () => {
  const router = useRouter();
  const params = useLocalSearchParams(); // Mengambil data dari detail menu

  // State untuk memilih metode pembayaran (default: cash)
  const [selectedMethod, setSelectedMethod] = useState('cash');

  // Mengambil data pesanan (dengan nilai default jika params kosong)
  const itemName = params.title || "Menu Pilihan";
  const itemQty = params.qty || 1;
  const itemPrice = Number(params.price || 0);
  const totalItemPrice = itemPrice * Number(itemQty);

  const appFee = 2000;
  const deliveryFee = 5000;
  const grandTotal = totalItemPrice + appFee + deliveryFee;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      <Stack.Screen options={{ headerShown: false }} />

      {/* Header */}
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

      <ScrollView contentContainerStyle={{ paddingHorizontal: 25, paddingBottom: 40 }}>
        <Text style={{ fontSize: 32, fontWeight: 'bold', marginVertical: 20, color: '#000' }}>
          Pesanan Kamu
        </Text>

        {/* Rincian Pesanan Dinamis */}
        <View style={{ marginBottom: 30 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 }}>
            <Text style={{ fontSize: 16, color: '#333' }}>{itemQty}x {itemName}</Text>
            <Text style={{ fontSize: 16, color: '#333', fontWeight: '500' }}>
  {`Rp ${totalItemPrice.toLocaleString('id-ID')}`}
</Text>
          </View>

          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 }}>
            <Text style={{ fontSize: 16, color: '#333' }}>Biaya Aplikasi</Text>
            <Text style={{ fontSize: 16, color: '#333', fontWeight: '500' }}>Rp 2.000</Text>
          </View>

          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 }}>
            <Text style={{ fontSize: 16, color: '#333' }}>Biaya Pesan Antar</Text>
            <Text style={{ fontSize: 16, color: '#333', fontWeight: '500' }}>Rp 5.000</Text>
          </View>

          <View style={{ height: 2, backgroundColor: '#000', marginVertical: 15 }} />

          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#000' }}>Total Biaya</Text>
            <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#000' }}>
              Rp {grandTotal.toLocaleString('id-ID')}
            </Text>
          </View>

          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 5 }}>
            <Text style={{ fontSize: 12, color: '#666' }}>Estimasi Waktu Antar</Text>
            <Text style={{ fontSize: 12, color: '#333', fontWeight: 'bold' }}>30-35 mins</Text>
          </View>
        </View>

        {/* Metode Pembayaran (Bisa Dipilih) */}
        <View>

          {/* Bayar Cash */}
          <TouchableOpacity
            onPress={() => setSelectedMethod('cash')}
            style={{
              flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
              padding: 20, borderRadius: 15, marginBottom: 15, backgroundColor: '#333',
              borderWidth: selectedMethod === 'cash' ? 3 : 0, borderColor: '#66bb6a'
            }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <FontAwesome5 name="money-bill-wave" size={24} color="white" />
              <Text style={{ color: '#fff', fontSize: 18, fontWeight: 'bold', marginLeft: 15 }}>Bayar Cash aja</Text>
            </View>
            <MaterialCommunityIcons
              name={selectedMethod === 'cash' ? "radiobox-marked" : "radiobox-blank"}
              size={24} color="white"
            />
          </TouchableOpacity>

          {/* OVO */}
          <TouchableOpacity
            onPress={() => setSelectedMethod('ovo')}
            style={{
              flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
              padding: 20, borderRadius: 15, marginBottom: 15, backgroundColor: '#701bb3',
              borderWidth: selectedMethod === 'ovo' ? 3 : 0, borderColor: '#66bb6a'
            }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <MaterialCommunityIcons name="credit-card-plus" size={24} color="white" />
              <Text style={{ color: '#fff', fontSize: 18, fontWeight: 'bold', marginLeft: 15 }}>Pake Ovo</Text>
            </View>
            <MaterialCommunityIcons
              name={selectedMethod === 'ovo' ? "radiobox-marked" : "radiobox-blank"}
              size={24} color="white"
            />
          </TouchableOpacity>

          {/* QRIS */}
          <TouchableOpacity
            onPress={() => setSelectedMethod('qris')}
            style={{
              flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
              padding: 20, borderRadius: 15, marginBottom: 15, backgroundColor: '#b31b4d',
              borderWidth: selectedMethod === 'qris' ? 3 : 0, borderColor: '#66bb6a'
            }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <MaterialCommunityIcons name="qrcode-scan" size={24} color="white" />
              <Text style={{ color: '#fff', fontSize: 18, fontWeight: 'bold', marginLeft: 15 }}>Pake Qris</Text>
            </View>
            <MaterialCommunityIcons
              name={selectedMethod === 'qris' ? "radiobox-marked" : "radiobox-blank"}
              size={24} color="white"
            />
          </TouchableOpacity>

        </View>

        {/* Tombol Konfirmasi Akhir */}
        <TouchableOpacity
          onPress={() => router.push({
            pathname: '/menunggu',
            params: {
              title: itemName,
              price: itemPrice,
              qty: itemQty
            }
          })}
          style={{
            backgroundColor: '#333', padding: 20, borderRadius: 15, marginTop: 10, alignItems: 'center'
          }}
        >
          <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 18 }}>Konfirmasi Pembayaran</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default CheckoutScreen;