import { supabase } from '@/lib/supabase';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, Button, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const router = useRouter();

  if (!permission) {
    // Camera permissions are still loading.
    return <View />;
  }

  if (!permission.granted) {
    // Camera permissions are not granted yet.
    return (
      <View className="flex-1 justify-center items-center p-4">
        <Text className="text-center mb-4 text-lg">We need your permission to show the camera</Text>
        <Button onPress={requestPermission} title="grant permission" />
      </View>
    );
  }

  async function handleBarCodeScanned({ type, data }: { type: string; data: string }) {
    if (scanned) return;
    setScanned(true);

    // Lookup item by barcode
    try {
      // Assuming 'barcode_value' stores the barcode content
      const { data: item, error } = await supabase
        .from('items')
        .select('id')
        .eq('barcode_value', data)
        .single();

      if (item) {
        router.push(`/item/${item.id}`);
      } else {
        Alert.alert("Not Found", "Item with this barcode not found in database.", [
          { text: "OK", onPress: () => setScanned(false) }
        ]);
      }
    } catch (e) {
      Alert.alert("Error", "Failed to lookup item.");
      setScanned(false);
    }
  }

  return (
    <View className="flex-1 justify-center">
      <CameraView
        style={StyleSheet.absoluteFillObject}
        onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
        barcodeScannerSettings={{
          barcodeTypes: ["qr", "ean13", "ean8", "code128"],
        }}
      />
      <View className="flex-1 justify-end items-center pb-12 bg-transparent">
        {scanned && <Button title={'Tap to Scan Again'} onPress={() => setScanned(false)} />}
      </View>

      {/* Overlay for scan area */}
      <View className="absolute top-0 left-0 right-0 bottom-0 justify-center items-center pointer-events-none">
        <View className="w-64 h-64 border-2 border-white rounded-xl bg-transparent opacity-50" />
        <Text className="text-white mt-4 font-semibold drop-shadow-md">Scan Barcode / QR Code</Text>
      </View>
    </View>
  );
}
