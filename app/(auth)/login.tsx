import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useRouter } from 'expo-router';
import { Loader2 } from 'lucide-react-native';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { Alert, Text, TextInput, TouchableOpacity, View } from 'react-native';
import * as z from 'zod';
import { supabase } from '../../lib/supabase';

const loginSchema = z.object({
    email: z.string().email('Invalid email address'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function Login() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const { control, handleSubmit, formState: { errors } } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
    });

    const onSubmit = async (data: LoginFormData) => {
        setLoading(true);
        const { error } = await supabase.auth.signInWithPassword({
            email: data.email,
            password: data.password,
        });

        if (error) {
            Alert.alert('Error', error.message);
        }
        // Redirect is handled by RootLayout
        setLoading(false);
    };

    return (
        <View className="flex-1 bg-slate-950 justify-center px-6">
            <View className="items-center mb-10">
                <Text className="text-4xl font-bold text-amber-400 mb-2">TCG Master</Text>
                <Text className="text-slate-400">Welcome back, collector!</Text>
            </View>

            <View className="space-y-4">
                <View>
                    <Text className="text-slate-200 mb-1">Email</Text>
                    <Controller
                        control={control}
                        name="email"
                        render={({ field: { onChange, onBlur, value } }) => (
                            <TextInput
                                className="bg-slate-900 text-white p-4 rounded-xl border border-slate-800 focus:border-amber-400"
                                placeholder="Enter your email"
                                placeholderTextColor="#64748b"
                                onBlur={onBlur}
                                onChangeText={onChange}
                                value={value}
                                autoCapitalize="none"
                            />
                        )}
                    />
                    {errors.email && <Text className="text-red-500 mt-1">{errors.email.message}</Text>}
                </View>

                <View>
                    <Text className="text-slate-200 mb-1">Password</Text>
                    <Controller
                        control={control}
                        name="password"
                        render={({ field: { onChange, onBlur, value } }) => (
                            <TextInput
                                className="bg-slate-900 text-white p-4 rounded-xl border border-slate-800 focus:border-amber-400"
                                placeholder="Enter your password"
                                placeholderTextColor="#64748b"
                                secureTextEntry
                                onBlur={onBlur}
                                onChangeText={onChange}
                                value={value}
                            />
                        )}
                    />
                    {errors.password && <Text className="text-red-500 mt-1">{errors.password.message}</Text>}
                </View>

                <TouchableOpacity
                    onPress={handleSubmit(onSubmit)}
                    disabled={loading}
                    className={`bg-amber-500 p-4 rounded-xl items-center flex-row justify-center ${loading ? 'opacity-70' : ''}`}
                >
                    {loading ? <Loader2 className="animate-spin text-slate-900 mr-2" size={20} /> : null}
                    <Text className="text-slate-950 font-bold text-lg">Login</Text>
                </TouchableOpacity>

                <View className="flex-row justify-center mt-4">
                    <Text className="text-slate-400">Don't have an account? </Text>
                    <Link href="/signup" asChild>
                        <TouchableOpacity>
                            <Text className="text-amber-400 font-bold">Sign Up</Text>
                        </TouchableOpacity>
                    </Link>
                </View>
            </View>
        </View>
    );
}
