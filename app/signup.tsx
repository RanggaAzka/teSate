import ButtomCustom from "@/components/ButtomCustom";
import CustomInput from "@/components/CustomInput";
import { router } from "expo-router";
import React from "react";
import { Image, StatusBar, Text, TouchableOpacity, View } from "react-native";

export default function RegisterScreen() {
    return (
        <View
            style={{
                flex: 1,
                backgroundColor: "#ffffff",
                alignItems: "center",
                paddingHorizontal: 20,
            }}
        >
            <StatusBar barStyle="dark-content" />

            {/* Image */}
            <Image
                source={require("../assets/images/sate.png")} // ganti sesuai gambar kamu
                style={{
                    width: 140,
                    height: 140,
                    marginTop: 60,
                    resizeMode: "contain",
                }}
            />

            {/* Title */}
            <Text
                style={{
                    fontSize: 26,
                    fontWeight: "bold",
                    marginTop: 10,
                    color: "#111",
                }}
            >
                Daftar dulu
            </Text>

            {/* Subtitle */}
            <Text
                style={{
                    textAlign: "center",
                    marginTop: 8,
                    color: "#666",
                    fontSize: 14,
                    lineHeight: 20,
                    paddingHorizontal: 20,
                    marginBottom: 30,
                }}
            >
                Daftarin akun kamu disini, isi yang lengkap ya data yang aku minta,
                jangan sampe ngga!
            </Text>

            {/* Input */}
            <CustomInput placeholder="Nama Lengkap" />
            <CustomInput placeholder="Email" />
            <CustomInput placeholder="Password" secure />
            <CustomInput placeholder="Konfirmasi Password" secure />

            {/* Button Daftar */}
            <ButtomCustom title="Masuk" onPress={() => router.push('/')} />

            {/* Text Masuk */}
            <View
                style={{
                    flexDirection: "row",
                    marginTop: 15,
                }}
            >
                <Text style={{ color: "#333", fontSize: 14 }}>
                    Sudah Punya Akun?{" "}
                </Text>
                <TouchableOpacity onPress={() => router.push('/login')}>
                    <Text
                        style={{
                            color: "#2F80ED",
                            fontSize: 14,
                            fontWeight: "600",
                        }}
                    >
                        Masuk
                    </Text>
                </TouchableOpacity>

            </View>
        </View>
    );
}