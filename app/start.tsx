import { router } from "expo-router";
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";

export default function LandingScreen() {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#ffffff",
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 20,
      }}
    >
      {/* Gambar */}
      <Image
        source={require("../assets/images/sate.png")} // ganti sesuai gambar kamu
        resizeMode="contain"
        style={{
          width: 250,
          height: 200,
          marginBottom: 20,
        }}
      />

      {/* Judul */}
      <Text
        style={{
          fontSize: 22,
          fontWeight: "bold",
          textAlign: "center",
          marginBottom: 10,
        }}
      >
        Pet Cepet, Sen Pesen!
      </Text>

      {/* Deskripsi */}
      <Text
        style={{
          fontSize: 14,
          textAlign: "center",
          color: "#555",
          marginBottom: 25,
        }}
      >
        Pengantaran ke rumah, dan{"\n"}
        reservasi online untuk sate Cak Awih
      </Text>

      {/* Tombol */}
      <TouchableOpacity onPress={() => router.push('/login')}
        style={{
          backgroundColor: "#6cc04a",
          paddingVertical: 14,
          paddingHorizontal: 60,
          borderRadius: 8,
          marginBottom: 10,

          // shadow biar mirip
          shadowColor: "#7c3aed",
          shadowOffset: { width: 0, height: 0 },
          shadowOpacity: 0.6,
          shadowRadius: 8,
          elevation: 5,
        }}
      >
        <Text
          style={{
            color: "#fff",
            fontWeight: "600",
          }}
        >
          Pesan Sekarang!
        </Text>
      </TouchableOpacity>
      {/* Login */}

      {/* Login - Bagian yang sudah diperbaiki */}
      <View style={{ flexDirection: "row", alignItems: "center" }}>
        <Text
          style={{
            fontSize: 13,
            color: "#333",
          }}
        >
          Sudah Punya Akun?{" "}
        </Text>
        <TouchableOpacity onPress={() => router.push('/login')}>
          <Text
            style={{
              fontSize: 13,
              color: "#2f6df6",
              textDecorationLine: "underline",
              fontWeight: "bold"
            }}
          >
            Masuk
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}