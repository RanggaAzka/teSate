import ButtomCustom from "@/components/ButtomCustom";
import CustomInput from "@/components/CustomInput";
import { router } from "expo-router";
import React, { useState } from "react";
import {
    Image,
    Text,
    TouchableOpacity,
    View
} from "react-native";

export default function LoginScreen() {
    const [remember, setRemember] = useState(false);

    return (
        <View
            style={{
                flex: 1,
                backgroundColor: "#ffffff",
                alignItems: "center",
                paddingHorizontal: 20,
                paddingTop: 80,
            }}
        >
            {/* Gambar */}
            <Image
                source={require("../assets/images/sate.png")} // ganti sesuai asset kamu
                resizeMode="contain"
                style={{
                    width: 200,
                    height: 120,
                    marginBottom: 20,
                }}
            />

            {/* Judul */}
            <Text
                style={{
                    fontSize: 22,
                    fontWeight: "bold",
                    marginBottom: 5,
                }}
            >
                Login dulu kali ah
            </Text>

            {/* Sub */}
            <Text
                style={{
                    fontSize: 13,
                    color: "#555",
                    marginBottom: 25,
                }}
            >
                Masuk pake akun kamu yang udah didaftarin ya!
            </Text>

            {/* Input Email */}
            <CustomInput placeholder="Email" />

            {/* Input Password */}
            <CustomInput placeholder="Password" secure />

            {/* Remember + lupa password */}
            <View
                style={{
                    width: "100%",
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 20,
                }}
            >
                <TouchableOpacity
                    onPress={() => setRemember(!remember)}
                    style={{ flexDirection: "row", alignItems: "center" }}
                >
                    <View
                        style={{
                            width: 16,
                            height: 16,
                            borderRadius: 3,
                            backgroundColor: remember ? "#6cc04a" : "#ccc",
                            marginRight: 6,
                        }}
                    />
                    <Text style={{ fontSize: 12 }}>Ingatin akunku</Text>
                </TouchableOpacity>

                <Text
                    style={{
                        fontSize: 12,
                        color: "#2f6df6",
                        fontWeight: "500",
                    }}
                >
                    Lupa password?
                </Text>
            </View>

            {/* Tombol Masuk */}
            <ButtomCustom title="Masuk" onPress={() => router.push('/')} />

            {/* Tombol Admin */}
            <ButtomCustom title="Masuk Admin" onPress={() => router.push('/admin1')} />

            {/* Daftar */}
            
           {/* Login - Bagian yang sudah diperbaiki */}
<View style={{ flexDirection: "row", alignItems: "center" }}>
  <Text
    style={{
      fontSize: 13,
      color: "#333",
    }}
  >
    Belom Punya Akun?{" "}
  </Text>
  <TouchableOpacity onPress={() => router.push('/signup')}>
    <Text
      style={{
        fontSize: 13,
        color: "#2f6df6",
        textDecorationLine: "underline",
        fontWeight: "bold"
      }}
    >
      Daftar Dulss
    </Text>
  </TouchableOpacity>
</View>
        </View>
    );
}