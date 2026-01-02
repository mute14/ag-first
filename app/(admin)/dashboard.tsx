import { useAuth } from '@/providers/AuthProvider';
import { useRouter } from 'expo-router';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';

export default function AdminDashboard() {
    const { signOut } = useAuth();
    const router = useRouter();

    return (
        <ScrollView className="flex-1 bg-gray-50 p-6">
            <View className="flex-row justify-between items-center mb-8">
                <Text className="text-3xl font-bold text-gray-800">Dashboard</Text>
                <TouchableOpacity onPress={() => signOut()} className="bg-red-500 px-4 py-2 rounded-lg">
                    <Text className="text-white font-medium">Logout</Text>
                </TouchableOpacity>
            </View>

            <View className="flex-row gap-4 mb-6">
                <View className="flex-1 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <Text className="text-gray-500 text-sm mb-1">Total Items</Text>
                    <Text className="text-2xl font-bold">100</Text>
                </View>
                <View className="flex-1 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <Text className="text-gray-500 text-sm mb-1">Active Loans</Text>
                    <Text className="text-2xl font-bold text-blue-600">12</Text>
                </View>
                <View className="flex-1 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <Text className="text-gray-500 text-sm mb-1">Pending Reservations</Text>
                    <Text className="text-2xl font-bold text-orange-500">5</Text>
                </View>
            </View>

            <Text className="text-xl font-bold text-gray-800 mb-4">Quick Actions</Text>
            <View className="flex-row flex-wrap gap-4">
                <TouchableOpacity className="bg-blue-600 p-4 rounded-xl items-center flex-1 min-w-[150px]">
                    <Text className="text-white font-bold text-lg">Add Item</Text>
                </TouchableOpacity>
                <TouchableOpacity className="bg-white border border-gray-200 p-4 rounded-xl items-center flex-1 min-w-[150px]">
                    <Text className="text-gray-700 font-bold text-lg">Manage Items</Text>
                </TouchableOpacity>
                <TouchableOpacity className="bg-white border border-gray-200 p-4 rounded-xl items-center flex-1 min-w-[150px]">
                    <Text className="text-gray-700 font-bold text-lg">View Users</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
}
