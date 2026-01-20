import { Coins, Flame } from 'lucide-react-native';
import { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { toast } from 'sonner-native';
import { supabase } from '../../lib/supabase';
import { useAuthStore } from '../../store/authStore';

export default function Home() {
    const { profile, setProfile, refreshProfile } = useAuthStore();
    const [loading, setLoading] = useState(false);

    const handleDailyReward = async () => {
        if (!profile) return;
        setLoading(true);

        const newGold = (profile.gold || 0) + 50;

        const { error } = await supabase
            .from('profiles')
            .update({ gold: newGold })
            .eq('id', profile.id);

        if (error) {
            toast.error('Failed to claim reward');
        } else {
            toast.success('Reward Claimed!', { description: 'You received 50 Gold!' });
            await refreshProfile();
        }
        setLoading(false);
    };

    return (
        <View className="flex-1 bg-slate-950 p-6 pt-16">
            <View className="flex-row justify-between items-center mb-10">
                <View>
                    <Text className="text-slate-400 text-lg">Hello,</Text>
                    <Text className="text-white text-3xl font-bold">{profile?.username || 'Player'}</Text>
                </View>
                <TouchableOpacity className="bg-slate-900 border border-amber-500/50 px-4 py-2 rounded-full flex-row items-center">
                    <Coins size={20} color="#fbbf24" style={{ marginRight: 8 }} />
                    <Text className="text-amber-400 font-bold text-lg">{profile?.gold ?? 0}</Text>
                </TouchableOpacity>
            </View>

            <View className="bg-slate-900 rounded-2xl p-6 border border-slate-800">
                <View className="flex-row items-center mb-4">
                    <View className="w-12 h-12 bg-amber-500/20 rounded-full items-center justify-center mr-4">
                        <Flame size={24} color="#fbbf24" />
                    </View>
                    <View>
                        <Text className="text-white font-bold text-xl">Daily Reward</Text>
                        <Text className="text-slate-400">Claim your daily gold!</Text>
                    </View>
                </View>

                <TouchableOpacity
                    onPress={handleDailyReward}
                    disabled={loading}
                    className={`bg-amber-500 w-full py-3 rounded-xl items-center ${loading ? 'opacity-70' : ''}`}
                >
                    <Text className="text-slate-950 font-bold text-lg">Claim 50 Gold</Text>
                </TouchableOpacity>
            </View>

            <View className="mt-8">
                <Text className="text-white text-xl font-bold mb-4">News</Text>
                <View className="bg-slate-900 rounded-xl p-4 border border-slate-800">
                    <Text className="text-slate-300">Welcome to the Alpha version of TCG Master. Start collecting cards today!</Text>
                </View>
            </View>
        </View>
    );
}
