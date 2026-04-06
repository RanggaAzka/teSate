import { Feather } from '@expo/vector-icons';
import React from 'react';
import { Image, Text, View } from 'react-native';

interface ProductProps {
  item: {
    title: string;
    description: string;
    price: number;
    thumbnail: string;
  };
}

const CardName = ({ item }: ProductProps) => {
  return (
    <View style={{
      backgroundColor: '#fff',
      borderRadius: 20,
      padding: 12,
      margin: 8,
      // Bayangan (Shadow)
      elevation: 4,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
    }}>
      {/* Container Gambar dengan tinggi tetap agar tidak lonjong */}
      <View style={{ alignItems: 'center', marginBottom: 10 }}>
        <Image 
          source={{ uri: item.thumbnail }} 
          style={{ width: '100%', height: 110 }} 
          resizeMode="contain"
        />
      </View>

      {/* Nama Produk - Dibatasi 1 baris */}
      <Text numberOfLines={1} style={{ fontWeight: 'bold', fontSize: 15, color: '#333' }}>
        {item.title}
      </Text>

      {/* Deskripsi - Dibatasi 2 baris */}
      <Text numberOfLines={2} style={{ fontSize: 10, color: '#666', marginVertical: 4, height: 30 }}>
        {item.description}
      </Text>

      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 5 }}>
        <Text>{`Rp ${(item.price * 1000).toLocaleString('id-ID')}`}</Text>
        
        <View style={{ backgroundColor: '#66bb6a', padding: 6, borderRadius: 8 }}>
          <Feather name="shopping-cart" size={14} color="white" />
        </View>
      </View>
    </View>
  );
};

export default CardName;