import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const MenuListScreen = () => {
  const router = useRouter();

  // Data dummy untuk menu
  const menuItems = [
    { id: 1, title: 'Sate Ayam Cik', price: 15000, desc: 'Sate ayam dengan daging super pasar kramat jati' },
    { id: 2, title: 'Sate Ayam Cik', price: 15000, desc: 'Sate ayam dengan daging super pasar kramat jati' },
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 20, paddingBottom: 100 }}>
        
        {/* Header */}
        <View style={{ marginBottom: 25 }}>
          <Text style={{ fontSize: 28, fontWeight: 'bold', color: '#000' }}>Sore, Cak Awih</Text>
        </View>

        {/* Kategori Tab */}
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 30 }}>
          <TouchableOpacity style={{ flex: 1, paddingVertical: 12, marginHorizontal: 5, borderRadius: 12, alignItems: 'center', backgroundColor: '#66bb6a' }}>
            <Text style={{ color: '#fff', fontWeight: 'bold' }}>Makanan</Text>
          </TouchableOpacity>
          <TouchableOpacity style={{ flex: 1, paddingVertical: 12, marginHorizontal: 5, borderRadius: 12, alignItems: 'center', backgroundColor: '#e8f5e9', borderWidth: 1, borderColor: '#e0e0e0' }}>
            <Text style={{ color: '#4caf50', fontWeight: 'bold' }}>Minuman</Text>
          </TouchableOpacity>
          <TouchableOpacity style={{ flex: 1, paddingVertical: 12, marginHorizontal: 5, borderRadius: 12, alignItems: 'center', backgroundColor: '#e8f5e9', borderWidth: 1, borderColor: '#e0e0e0' }}>
            <Text style={{ color: '#4caf50', fontWeight: 'bold' }}>Snack</Text>
          </TouchableOpacity>
        </View>

        {/* Grid Menu */}
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
          {menuItems.map((item) => (
            <View 
              key={item.id} 
              style={{ 
                width: '48%', 
                backgroundColor: '#fff', 
                borderRadius: 20, 
                padding: 12, 
                marginBottom: 20,
                borderWidth: 1,
                borderColor: '#f0f0f0',
                elevation: 5, // Shadow Android
                shadowColor: '#000', // Shadow iOS
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 10,
              }}
            >
              <Image 
                source={require('../assets/images/sate.png')} // Sesuaikan path gambar Anda
                style={{ width: '100%', height: 100, marginBottom: 10 }}
                resizeMode="contain"
              />
              <Text style={{ fontWeight: 'bold', fontSize: 16, marginBottom: 4 }}>{item.title}</Text>
              <Text style={{ fontSize: 10, color: '#666', marginBottom: 10 }} numberOfLines={2}>
                {item.desc}
              </Text>
              
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text style={{ fontWeight: 'bold', fontSize: 14 }}>
                  {`Rp ${item.price.toLocaleString('id-ID')}`}
                </Text>
                <View style={{ flexDirection: 'row' }}>
                  <TouchableOpacity style={{ backgroundColor: '#e0e0e0', padding: 6, borderRadius: 8, marginRight: 5 }}>
                    <Feather name="edit-3" size={16} color="#333" />
                  </TouchableOpacity>
                  <TouchableOpacity style={{ backgroundColor: '#d32f2f', padding: 6, borderRadius: 8 }}>
                    <MaterialCommunityIcons name="delete" size={16} color="#fff" />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Tombol Back Fixed di Bawah */}
      <View style={{ position: 'absolute', bottom: 50, width: '100%', paddingHorizontal: 20 }}>
        <TouchableOpacity 
          onPress={() => router.back()}
          style={{
            backgroundColor: '#333',
            height: 60,
            borderRadius: 15,
            justifyContent: 'center',
            alignItems: 'center',
            elevation: 8,
          }}
        >
          <Text style={{ color: '#fff', fontSize: 18, fontWeight: 'bold' }}>Back</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default MenuListScreen;