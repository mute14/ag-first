import { supabase } from '@/lib/supabase';
import { Database } from '@/types/database.types';
import { useEffect, useState } from 'react';
import { FlatList, Image, RefreshControl, Text, TouchableOpacity, View } from 'react-native';

type Item = Database['public']['Tables']['items']['Row'];

export default function ItemsScreen() {
    const [items, setItems] = useState<Item[]>([]);
    const [loading, setLoading] = useState(true);

    async function fetchItems() {
        setLoading(true);
        const { data, error } = await supabase.from('items').select('*').order('name');
        if (error) {
            console.error(error);
        } else {
            setItems(data || []);
        }
        setLoading(false);
    }

    useEffect(() => {
        fetchItems();
    }, []);

    const renderItem = ({ item }: { item: Item }) => (
        <TouchableOpacity className="flex-row p-4 bg-white mb-2 mx-2 rounded-lg shadow-sm border border-gray-100">
            <Image
                source={{ uri: item.image_url || 'https://via.placeholder.com/80' }}
                className="w-16 h-16 rounded-md bg-gray-200"
            />
            <View className="ml-4 flex-1 justify-center">
                <Text className="text-lg font-semibold text-gray-800">{item.name}</Text>
                <Text className="text-gray-500 text-sm" numberOfLines={1}>{item.description}</Text>
                <View className="flex-row mt-1">
                    <Text className={`text-xs px-2 py-0.5 rounded-full ${item.available_quantity > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                        {item.available_quantity > 0 ? 'Available' : 'Out of Stock'}
                    </Text>
                </View>
            </View>
        </TouchableOpacity>
    );

    return (
        <View className="flex-1 bg-gray-50">
            <FlatList
                data={items}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                contentContainerStyle={{ paddingVertical: 10 }}
                refreshControl={<RefreshControl refreshing={loading} onRefresh={fetchItems} />}
                ListEmptyComponent={
                    !loading ? <Text className="text-center text-gray-500 mt-10">No items found</Text> : null
                }
            />
        </View>
    );
}
