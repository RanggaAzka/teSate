import ButtomCustom from '@/components/ButtomCustom';
import CustomInput from '@/components/CustomInput';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const AddMenuScreen = () => {
  const [category, setCategory] = useState('Makanan');
  const [form, setForm] = useState({ name: '', price: '', stock: '', time: '' });

  const categories = ['Makanan', 'Minuman', 'Snack'];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      <StatusBar style="dark" />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 20 }}>

          {/* Header */}
          <View style={{ marginBottom: 25 }}>
            <Text style={{ fontSize: 28, fontWeight: 'bold', color: '#000' }}>
              Sore, Cak Awih
            </Text>
          </View>

          {/* Kategori Tab */}
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 30 }}>
            {categories.map((item) => (
              <TouchableOpacity
                key={item}
                onPress={() => setCategory(item)}
                style={{
                  flex: 1,
                  paddingVertical: 12,
                  marginHorizontal: 5,
                  borderRadius: 12,
                  alignItems: 'center',
                  borderWidth: 1,
                  borderColor: category === item ? '#66bb6a' : '#e0e0e0',
                  backgroundColor: category === item ? '#66bb6a' : '#e8f5e9'
                }}
              >
                <Text style={{
                  fontWeight: '600',
                  fontSize: 14,
                  color: category === item ? '#fff' : '#4caf50'
                }}>
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Form Input */}
          <View style={{ marginBottom: 20 }}>
            <CustomInput placeholder="Masukan Nama Makanan" />
            <CustomInput placeholder="Masukan Harga" />
            <CustomInput placeholder="Masukan Stock" />
            <CustomInput placeholder="Masukan waktu masak (mins)" />
          </View>

          {/* Button Actions */}
          <View style={{ marginTop: 10 }}>
           <ButtomCustom title="Masukin Menu" onPress={() => router.push('/admin3')} />

            <TouchableOpacity onPress={() => router.push('/admin2')} style={{
              backgroundColor: '#333',
              padding: 14,
              borderRadius: 12,
              justifyContent: 'center',
              alignItems: 'center',
              elevation: 4,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.2,
              shadowRadius: 4,
            }}>
              <Text style={{ color: '#fff', fontSize: 16, fontWeight: 'bold' }}>Liat Pesenan</Text>
            </TouchableOpacity>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default AddMenuScreen;