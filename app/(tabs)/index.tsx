import CardName from '@/components/CardName';
import { Feather } from '@expo/vector-icons'; // Untuk ikon eror
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl // Tambahkan ini untuk tarik-ke-atas (refresh)
  ,


  SafeAreaView,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  thumbnail: string;
  [key: string]: any;
}

export default function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null); // State untuk eror
  const [refreshing, setRefreshing] = useState(false);
  const formatRupiah = (number: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(number);
};

  const fetchProducts = async () => {
    try {
      setError(null); // Reset eror sebelum fetch
      const res = await fetch('https://dummyjson.com/products');
      
      if (!res.ok) {
        throw new Error('Gagal mengambil data dari server.');
      }

      const json = await res.json();
      setProducts(json.products);
    } catch (err: any) {
      setError(err.message || 'Terjadi kesalahan jaringan.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Handler untuk refresh (tarik ke atas)
  const onRefresh = () => {
    setRefreshing(true);
    fetchProducts();
  };

  // Tampilan Loading
  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' }}>
        <ActivityIndicator size="large" color="#66bb6a" />
        <Text style={{ marginTop: 10, color: '#666' }}>Memuat menu lezat...</Text>
      </View>
    );
  }

  // Tampilan Eror (Error Handling View)
  if (error) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20, backgroundColor: '#fff' }}>
        <Feather name="wifi-off" size={64} color="#ccc" />
        <Text style={{ fontSize: 18, fontWeight: 'bold', marginTop: 15 }}>Yah, Koneksi Putus</Text>
        <Text style={{ color: '#666', textAlign: 'center', marginTop: 5 }}>{error}</Text>
        <TouchableOpacity 
          onPress={() => {
            setLoading(true);
            fetchProducts();
          }}
          style={{ backgroundColor: '#66bb6a', paddingHorizontal: 30, paddingVertical: 12, borderRadius: 25, marginTop: 20 }}
        >
          <Text style={{ color: '#fff', fontWeight: 'bold' }}>Coba Lagi</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff', paddingTop: 40 }}>
      {/* Header Alamat */}
      <View style={{ alignItems: 'center', marginBottom: 20 }}>
        <Text style={{ color: '#666', fontSize: 14 }}>Bambu Apus, Jakarta Timur</Text>
      </View>

      {/* Salam Pengguna */}
      <View style={{ paddingHorizontal: 20, marginBottom: 15 }}>
        <Text style={{ fontSize: 28, fontWeight: 'bold' }}>Sore, Mang Saswi</Text>
      </View>

      {/* Search Bar */}
      <View style={{ paddingHorizontal: 20, marginBottom: 20 }}>
        <TextInput
          placeholder="Cari Kesukaan kamu!"
          style={{
            backgroundColor: '#f8f8f8',
            padding: 15,
            borderRadius: 15,
            borderWidth: 1,
            borderColor: '#eee',
            fontSize: 16
          }}
        />
      </View>

      {/* Category Tabs */}
      <View style={{ marginBottom: 20 }}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 15 }}>
          {['Rekomendasi', 'Makanan', 'Minuman', 'Cemilan'].map((cat, index) => (
            <TouchableOpacity key={cat} style={{
              backgroundColor: index === 0 ? '#66bb6a' : '#e8f5e9',
              paddingVertical: 10,
              paddingHorizontal: 20,
              borderRadius: 12,
              marginHorizontal: 5
            }}>
              <Text style={{ color: index === 0 ? '#fff' : '#333', fontWeight: '600' }}>{cat}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Product List Grid */}
      <FlatList
        data={products}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        contentContainerStyle={{ paddingHorizontal: 10, paddingBottom: 20 }}
        // Fitur tarik untuk segarkan (Pull to Refresh)
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#66bb6a']} />
        }
        // Jika data kosong setelah fetch sukses
        ListEmptyComponent={
          <View style={{ alignItems: 'center', marginTop: 50 }}>
            <Text style={{ color: '#999' }}>Menu tidak ditemukan.</Text>
          </View>
        }
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={{ flex: 1 }}
            onPress={() => router.push({
              pathname: '/detailmenu',
              params: { 
                id: item.id,
                title: item.title,
                description: item.description,
                price: item.price,
                thumbnail: item.thumbnail
              }
            })}
          >
            <CardName item={item} />
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}