import CustomInput from '@/components/CustomInput';
import { Feather, Ionicons, MaterialIcons } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import React from 'react';
import { ImageBackground, ScrollView, Text, TouchableOpacity, View } from 'react-native';

const ProfileScreen = () => {
    const router = useRouter();

    return (
        <View style={{ flex: 1, backgroundColor: '#fff' }}>
            <Stack.Screen options={{ headerShown: false }} />

            {/* Header Hijau dengan Motif */}
            <ImageBackground
                source={{ uri: 'https://img.freepik.com/free-vector/food-pattern-design_23-2148468414.jpg' }} // Ganti dengan asset lokal sate kamu
                style={{ width: '100%', height: 250, paddingTop: 50 }}
                imageStyle={{ opacity: 0.8, backgroundColor: '#66bb6a' }} // Warna hijau seperti di mockup
            >
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20 }}>
                    <TouchableOpacity onPress={() => router.back()}>
                        <Ionicons name="arrow-back" size={28} color="white" />
                    </TouchableOpacity>
                    <TouchableOpacity>
                        <Ionicons name="settings-outline" size={26} color="white" />
                    </TouchableOpacity>
                </View>
            </ImageBackground>

            {/* Kontainer Putih Melengkung */}
            <View style={{
                flex: 1,
                backgroundColor: '#fff',
                marginTop: -40,
                borderTopLeftRadius: 35,
                borderTopRightRadius: 35,
                paddingHorizontal: 25,
                paddingTop: 40
            }}>

                <ScrollView showsVerticalScrollIndicator={false}>
                    {/* Kolom Input (ReadOnly sesuai mockup) */}
                    <View style={{ gap: 15, marginBottom: 30 }}>
                        <CustomInput placeholder="Nama Lengkap" />
                        <CustomInput placeholder="Email" />
                        <CustomInput placeholder="Alamat" />
                        <CustomInput placeholder="Password" secure/>
                    </View>

                    {/* Menu Navigasi */}
                    <TouchableOpacity style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 15 }}>
                        <Text style={{ fontSize: 16, color: '#333', fontWeight: '500' }}>Kebijakan dan Privasi</Text>
                        <Feather name="chevron-right" size={20} color="#666" />
                    </TouchableOpacity>

                    <TouchableOpacity style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 15 }}>
                        <Text style={{ fontSize: 16, color: '#333', fontWeight: '500' }}>Riwayat Order</Text>
                        <Feather name="chevron-right" size={20} color="#666" />
                    </TouchableOpacity>

                    {/* Tombol Action di Bawah */}
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 40, marginBottom: 20 }}>
                        <TouchableOpacity style={{
                            flexDirection: 'row', backgroundColor: '#333', padding: 15,
                            borderRadius: 12, alignItems: 'center', width: '48%', justifyContent: 'center'
                        }}>
                            <Text style={{ color: '#fff', fontWeight: 'bold', marginRight: 8 }}>Edit Profile</Text>
                            <Feather name="edit-3" size={16} color="white" />
                        </TouchableOpacity>

                        <TouchableOpacity style={{
                            flexDirection: 'row', backgroundColor: '#b31b4d', padding: 15,
                            borderRadius: 12, alignItems: 'center', width: '48%', justifyContent: 'center'
                        }}>
                            <Text style={{ color: '#fff', fontWeight: 'bold', marginRight: 8 }}>Keluar</Text>
                            <MaterialIcons name="logout" size={16} color="white" />
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </View>
        </View>
    );
};

export default ProfileScreen;