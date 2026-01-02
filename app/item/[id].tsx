import { supabase } from '@/lib/supabase';
import { useAuth } from '@/providers/AuthProvider';
import { Database } from '@/types/database.types';
import { Image } from 'expo-image';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, ScrollView, Text, TouchableOpacity, View } from 'react-native';

type Item = Database['public']['Tables']['items']['Row'];

export default function ItemDetail() {
    const { id } = useLocalSearchParams();
    const [item, setItem] = useState<Item | null>(null);
    const [loading, setLoading] = useState(true);
    const { session } = useAuth();
    const router = useRouter();

    useEffect(() => {
        async function fetchItem() {
            if (typeof id !== 'string') return;

            const { data, error } = await supabase.from('items').select('*').eq('id', id).single();
            if (error) {
                Alert.alert('Error', 'Item not found');
                router.back();
            } else {
                setItem(data);
            }
            setLoading(false);
        }
        fetchItem();
    }, [id]);

    async function handleCheckout() {
        if (!item || !session?.user) return;

        // Check if available
        if (item.available_quantity <= 0) {
            Alert.alert('Unavailable', 'This item is currently out of stock.');
            return;
        }

        const { error } = await supabase.from('transactions').insert({
            user_id: session.user.id,
            item_id: item.id,
            type: 'checkout'
        });

        if (error) {
            Alert.alert('Error', error.message);
        } else {
            Alert.alert('Success', `You have checked out: ${item.name}`);
            // Optionally update local state or re-fetch
            router.replace('/(tabs)/items');
        }
    }

    async function handleReserve() {
        // Navigate to reservation form (modal?) or perform simple reservation logic
        // For MVP, simple alert confirmation
        Alert.alert('Confirm Reservation', `Reserve ${item?.name}?`, [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Confirm',
                onPress: async () => {
                    if (!session?.user || !item) return;
                    const { error } = await supabase.from('reservations').insert({
                        user_id: session.user.id,
                        item_id: item.id,
                        start_date: new Date().toISOString(),
                        end_date: new Date(Date.now() + 86400000).toISOString(), // +1 day default
                        status: 'active' // or pending
                    });
                    if (error) Alert.alert('Error', error.message);
                    else Alert.alert('Reserved', 'Item reserved successfully.');
                }
            }
        ]);
    }

    if (loading) return <View className="flex-1 justify-center"><ActivityIndicator /></View>;
    if (!item) return <View className="flex-1 justify-center"><Text className="text-center">Item not found</Text></View>;

    return (
        <>
            <Stack.Screen options={{ title: 'Item Details', headerBackTitle: 'Back' }} />
            <ScrollView className="flex-1 bg-white">
                <Image
                    source={{ uri: item.image_url || 'https://via.placeholder.com/400' }}
                    className="w-full h-64 bg-gray-200"
                    contentFit="cover"
                />
                <View className="p-6">
                    <Text className="text-3xl font-bold text-gray-800 mb-2">{item.name}</Text>
                    <Text className="text-gray-500 text-base mb-6 leading-6">{item.description || 'No description available.'}</Text>

                    <View className="flex-row items-center mb-8">
                        <View className="flex-1">
                            <Text className="text-gray-500 text-sm">Status</Text>
                            <Text className={`text-lg font-semibold ${item.available_quantity > 0 ? 'text-green-600' : 'text-red-500'}`}>
                                {item.available_quantity > 0 ? 'Available' : 'Out of Stock'}
                            </Text>
                        </View>
                        <View className="flex-1">
                            <Text className="text-gray-500 text-sm">Location</Text>
                            <Text className="text-lg font-semibold text-gray-800">Shelf A-2</Text>
                        </View>
                    </View>

                    <View className="gap-4">
                        <TouchableOpacity
                            className={`p-4 rounded-xl items-center ${item.available_quantity > 0 ? 'bg-blue-600' : 'bg-gray-400'}`}
                            disabled={item.available_quantity <= 0}
                            onPress={handleCheckout}
                        >
                            <Text className="text-white text-lg font-bold">Check Out</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            className="bg-white border-2 border-blue-600 p-4 rounded-xl items-center"
                            onPress={handleReserve}
                        >
                            <Text className="text-blue-600 text-lg font-bold">Reserve</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>
        </>
    );
}
