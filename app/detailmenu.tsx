import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const ProductDetail = () => {
    const item = useLocalSearchParams();
    const router = useRouter();
    const [qty, setQty] = useState(1);
    const formatRupiah = (number: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        }).format(number);
    };

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
            {/* Menghilangkan header bawaan agar tidak double */}
            <Stack.Screen options={{ headerShown: false }} />

            {/* Custom Header - Memberikan jarak dari atas */}
            <View style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                paddingHorizontal: 20,
                paddingVertical: 10,
                alignItems: 'center'
            }}>
                <TouchableOpacity onPress={() => router.back()}>
                    <Feather name="arrow-left" size={28} color="black" />
                </TouchableOpacity>
                <TouchableOpacity>
                    <MaterialCommunityIcons name="magnify" size={28} color="black" />
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
                {/* Gambar Produk */}
                <View style={{ alignItems: 'center', marginVertical: 10 }}>
                    <Image
                        source={{ uri: item.thumbnail as string }}
                        style={{ width: '90%', height: 280 }}
                        resizeMode="contain"
                    />
                </View>

                <View style={{ paddingHorizontal: 25 }}>
                    {/* Judul Produk - Bold & Besar */}
                    <Text style={{ fontSize: 32, fontWeight: '900', color: '#000' }}>
                        {item.title}
                    </Text>

                    <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 8, marginBottom: 15 }}>
                        <MaterialCommunityIcons name="pot-steam-outline" size={22} color="#666" />
                        <Text style={{ marginLeft: 6, color: '#666' }}>26 mins</Text>
                    </View>

                    <Text style={{ fontSize: 14, color: '#555', lineHeight: 22, textAlign: 'justify' }}>
                        {item.description}. Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.
                    </Text>

                    {/* Harga & Counter - Mirip Mockup */}
                    <View style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginTop: 35
                    }}>
                        {/* Harga - Sekarang Dinamis mengikuti jumlah qty */}
                        <View style={{
                            backgroundColor: '#66bb6a',
                            paddingHorizontal: 20,
                            paddingVertical: 10,
                            borderRadius: 12
                        }}>
                            <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 18 }}>
                                {/* Tambahkan * qty agar harga update otomatis saat tombol plus/minus ditekan */}
                                {`Rp ${(Number(item.price) * qty * 1000).toLocaleString('id-ID')}`}
                            </Text>
                        </View>

                        {/* Counter - Ikon Lingkaran */}
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <TouchableOpacity onPress={() => qty > 1 && setQty(qty - 1)}>
                                <MaterialCommunityIcons name="minus-circle" size={35} color="#66bb6a" />
                            </TouchableOpacity>

                            <Text style={{ marginHorizontal: 15, fontSize: 20, fontWeight: 'bold' }}>
                                {qty}
                            </Text>

                            <TouchableOpacity onPress={() => setQty(qty + 1)}>
                                <MaterialCommunityIcons name="plus-circle" size={35} color="#66bb6a" />
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </ScrollView>

            {/* Footer Buttons - Floating di bawah */}
            <View style={{
                flexDirection: 'row',
                padding: 20,
                position: 'absolute',
                bottom: 0,
                backgroundColor: '#fff',
                width: '100%',
                borderTopWidth: 1,
                borderColor: '#f0f0f0'
            }}>
                <TouchableOpacity style={{
                    flex: 1,
                    backgroundColor: '#333',
                    padding: 18,
                    borderRadius: 15,
                    marginRight: 10,
                    alignItems: 'center',
                    elevation: 5 // Shadow untuk Android
                }}>
                    <Text style={{ color: '#fff', fontWeight: 'bold' }}>Add to Cart</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={() => router.push({
                        pathname: '/strukbayar',
                        params: {
                            title: item.title,
                            price: item.price,
                            qty: qty
                        }
                    })}
                    style={{
                        flex: 2,
                        backgroundColor: '#333',
                        padding: 18,
                        borderRadius: 15,
                        alignItems: 'center',
                        elevation: 5 // Shadow untuk Android
                    }}
                >
                    <Text style={{ color: '#fff', fontWeight: 'bold' }}>Pesan Sekarang!</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

export default ProductDetail;