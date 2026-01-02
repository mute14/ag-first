import { supabase } from '@/lib/supabase';
import { useAuth } from '@/providers/AuthProvider';
import { useEffect, useState } from 'react';
import { FlatList, RefreshControl, Text, View } from 'react-native';

// Define a joined type for specific query
type ReservationWithItem = {
    id: string;
    start_date: string;
    end_date: string;
    status: string;
    items: {
        name: string;
    } | null; // Single item joined via FK
};

export default function ReservationsScreen() {
    const { session } = useAuth();
    const [reservations, setReservations] = useState<ReservationWithItem[]>([]);
    const [loading, setLoading] = useState(true);

    async function fetchReservations() {
        if (!session?.user) return;
        setLoading(true);

        // Note: Supabase JS types for joins might need adjustment or manual casting if not generated perfectly.
        // For now we assume relationships are set up.
        // We select *, items(name) -> accessing the related item.
        const { data, error } = await supabase
            .from('reservations')
            .select(`
        id,
        start_date,
        end_date,
        status,
        items (
          name
        )
      `)
            .eq('user_id', session.user.id)
            .order('start_date', { ascending: false });

        if (error) {
            console.error(error);
        } else {
            // Cast or map data if needed. Supabase returns array of objects.
            // @ts-ignore: simplified typing for MVP
            setReservations(data || []);
        }
        setLoading(false);
    }

    useEffect(() => {
        fetchReservations();
    }, [session]);

    return (
        <View className="flex-1 bg-gray-50 p-4">
            <Text className="text-2xl font-bold mb-4 text-gray-800">My Reservations</Text>
            <FlatList
                data={reservations}
                keyExtractor={(item) => item.id}
                refreshControl={<RefreshControl refreshing={loading} onRefresh={fetchReservations} />}
                renderItem={({ item }) => (
                    <View className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-3">
                        <View className="flex-row justify-between mb-2">
                            <Text className="font-semibold text-lg">{item.items?.name || 'Unknown Item'}</Text>
                            <Text className={`capitalize font-medium ${item.status === 'active' ? 'text-green-600' : 'text-gray-500'}`}>{item.status}</Text>
                        </View>
                        <Text className="text-gray-600">From: {new Date(item.start_date).toLocaleDateString()}</Text>
                        <Text className="text-gray-600">To: {new Date(item.end_date).toLocaleDateString()}</Text>
                    </View>
                )}
                ListEmptyComponent={
                    !loading ? <Text className="text-center text-gray-500 mt-10">No reservations</Text> : null
                }
            />
        </View>
    );
}
