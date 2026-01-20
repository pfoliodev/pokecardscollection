import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useRouter } from 'expo-router';
import { Loader2 } from 'lucide-react-native';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { Alert, Text, TextInput, TouchableOpacity, View } from 'react-native';
import * as z from 'zod';
import { supabase } from '../../lib/supabase';

const signupSchema = z.object({
    username: z.string().min(3, 'Username must be at least 3 characters'),
    email: z.string().email('Invalid email address'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
});

type SignupFormData = z.infer<typeof signupSchema>;

export default function Signup() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const { control, handleSubmit, formState: { errors } } = useForm<SignupFormData>({
        resolver: zodResolver(signupSchema),
    });

    const onSubmit = async (data: SignupFormData) => {
        setLoading(true);
        const { error } = await supabase.auth.signUp({
            email: data.email,
            password: data.password,
            options: {
                data: {
                    username: data.username,
                },
            },
        });

        if (error) {
            Alert.alert('Error', error.message);
        } else {
            // Typically Supabase requires email verification unless disabled.
            // Assuming it logic handles "check email" or auto login if disabled.
            // If auto confirm is on, auth state change will trigger redirect.
            Alert.alert('Success', 'Account created! Please check your email for verification if required.');
        }
        setLoading(false);
    };

    return (
        <View className="flex-1 bg-slate-950 justify-center px-6">
            <View className="items-center mb-10">
                <Text className="text-4xl font-bold text-amber-400 mb-2">Create Account</Text>
                <Text className="text-slate-400">Join the guild, start collecting.</Text>
            </View>

            <View className="space-y-4">
                <View>
                    <Text className="text-slate-200 mb-1">Username</Text>
                    <Controller
                        control={control}
                        name="username"
                        render={({ field: { onChange, onBlur, value } }) => (
                            <TextInput
                                className="bg-slate-900 text-white p-4 rounded-xl border border-slate-800 focus:border-amber-400"
                                placeholder="Choose a username"
                                placeholderTextColor="#64748b"
                                onBlur={onBlur}
                                onChangeText={onChange}
                                value={value}
                                autoCapitalize="none"
                            />
                        )}
                    />
                    {errors.username && <Text className="text-red-500 mt-1">{errors.username.message}</Text>}
                </View>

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
                    <Text className="text-slate-950 font-bold text-lg">Sign Up</Text>
                </TouchableOpacity>

                <View className="flex-row justify-center mt-4">
                    <Text className="text-slate-400">Already have an account? </Text>
                    <Link href="/login" asChild>
                        <TouchableOpacity>
                            <Text className="text-amber-400 font-bold">Login</Text>
                        </TouchableOpacity>
                    </Link>
                </View>
            </View>
        </View>
    );
}
