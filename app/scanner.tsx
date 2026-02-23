import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "../src/constants/colors";

export default function ScannerScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const router = useRouter();

  const handleBarCodeScanned = ({ data }: { data: string }) => {
    if (scanned) return;
    setScanned(true);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

    // Parse bay number from QR
    const bayMatch = data.match(/bay[_-]?(\d)/i);
    const bayNumber = bayMatch ? bayMatch[1] : "1";

    setTimeout(() => {
      router.back();
    }, 1500);
  };

  if (!permission) {
    return (
      <View className="flex-1 items-center justify-center bg-background">
        <Text className="text-muted">Loading camera...</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View className="flex-1 items-center justify-center bg-background px-8">
        <View className="w-20 h-20 rounded-full bg-accent/10 items-center justify-center mb-6">
          <Ionicons name="camera-outline" size={36} color={Colors.accent} />
        </View>
        <Text className="text-xl font-bold text-foreground text-center mb-2">Camera Access</Text>
        <Text className="text-sm text-muted text-center mb-6">
          We need camera access to scan the QR code at your bay. Your session will stream directly to your profile.
        </Text>
        <TouchableOpacity
          onPress={requestPermission}
          className="bg-accent px-8 py-3.5 rounded-full"
        >
          <Text className="text-white font-bold text-base">Allow Camera</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-black">
      <CameraView
        style={StyleSheet.absoluteFillObject}
        barcodeScannerSettings={{ barcodeTypes: ["qr"] }}
        onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
      />

      {/* Overlay */}
      <View className="flex-1 items-center justify-center">
        {/* Top overlay */}
        <View className="absolute top-0 left-0 right-0 h-1/4 bg-black/40" />
        {/* Bottom overlay */}
        <View className="absolute bottom-0 left-0 right-0 h-1/4 bg-black/40" />

        {/* Scanner frame */}
        <View className="w-64 h-64 border-2 border-white/60 rounded-3xl relative">
          {/* Corner accents */}
          <View className="absolute -top-0.5 -left-0.5 w-8 h-8 border-t-4 border-l-4 border-accent rounded-tl-3xl" />
          <View className="absolute -top-0.5 -right-0.5 w-8 h-8 border-t-4 border-r-4 border-accent rounded-tr-3xl" />
          <View className="absolute -bottom-0.5 -left-0.5 w-8 h-8 border-b-4 border-l-4 border-accent rounded-bl-3xl" />
          <View className="absolute -bottom-0.5 -right-0.5 w-8 h-8 border-b-4 border-r-4 border-accent rounded-br-3xl" />
        </View>

        {scanned ? (
          <View className="mt-8 bg-success px-6 py-3 rounded-full flex-row items-center gap-2">
            <Ionicons name="checkmark-circle" size={20} color="white" />
            <Text className="text-white font-bold">Bay Connected!</Text>
          </View>
        ) : (
          <Text className="text-white/80 text-sm font-medium mt-8">
            Point at the QR code on your bay
          </Text>
        )}
      </View>
    </View>
  );
}
