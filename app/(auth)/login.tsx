import { supabase } from '@/lib/supabase';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Alert, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    async function signInWithEmail() {
        setLoading(true);
        const { error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        if (error) {
            Alert.alert('Login failed', error.message);
            setLoading(false);
        } else {
            // Auth state change will be caught by the AuthProvider and handling redirection
            setLoading(false);
        }
    }

    async function signUpWithEmail() {
        setLoading(true);
        const { error } = await supabase.auth.signUp({
            email,
            password,
            // Default to 'user' role via trigger or manual profile creation?
            // For MVP, we might rely on a trigger in Supabase to create profile, 
            // or we should insert it here.
            // Let's assume Supabase handles profile creation via Triggers usually, 
            // but without SQL access I can't write triggers easily.
            // I'll insert profile manually if I can, but standard signUp doesn't allow easy side effects client side without RLS issues?
            // Actually, standard practice: SignUp -> Trigger creates Profile.
            // I will assume the user (manager) will create accounts or I'll add logic later.
            // For now, allow signup.
        });

        if (error) {
            Alert.alert('Signup failed', error.message);
        } else {
            Alert.alert('Signup success', 'Please check your inbox for email verification!');
        }
        setLoading(false);
    }

    return (
        <View className="flex-1 justify-center items-center bg-gray-100 p-4">
            <View className="w-full max-w-sm bg-white p-6 rounded-2xl shadow-md">
                <Text className="text-2xl font-bold mb-6 text-center text-gray-800">Welcome Back</Text>

                <View className="mb-4">
                    <Text className="text-gray-600 mb-2">Email</Text>
                    <TextInput
                        className="w-full p-3 border border-gray-300 rounded-lg"
                        placeholder="email@example.com"
                        value={email}
                        onChangeText={setEmail}
                        autoCapitalize="none"
                    />
                </View>

                <View className="mb-6">
                    <Text className="text-gray-600 mb-2">Password</Text>
                    <TextInput
                        className="w-full p-3 border border-gray-300 rounded-lg"
                        placeholder="Password"
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry
                    />
                </View>

                <TouchableOpacity
                    className="w-full bg-blue-600 p-4 rounded-lg mb-4"
                    onPress={signInWithEmail}
                    disabled={loading}
                >
                    {loading ? (
                        <ActivityIndicator color="white" />
                    ) : (
                        <Text className="text-white text-center font-semibold text-lg">Sign In</Text>
                    )}
                </TouchableOpacity>

                <TouchableOpacity onPress={signUpWithEmail}>
                    <Text className="text-center text-blue-600">Don't have an account? Sign Up</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}
