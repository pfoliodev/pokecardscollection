import { LogOut } from 'lucide-react-native';
import { Text, TouchableOpacity, View } from 'react-native';
import { useAuthStore } from '../../store/authStore';

export default function ProfileScreen() {
    const { profile, signOut } = useAuthStore();

    return (
        <View className="flex-1 bg-slate-950 p-6 pt-16 items-center">
            <View className="w-24 h-24 bg-slate-800 rounded-full items-center justify-center mb-4 border-2 border-amber-500">
                <Text className="text-4xl text-amber-500 font-bold">{profile?.username?.charAt(0).toUpperCase()}</Text>
            </View>

            <Text className="text-white text-2xl font-bold mb-1">{profile?.username}</Text>
            <Text className="text-slate-400 mb-10">Gold: {profile?.gold}</Text>

            <TouchableOpacity
                onPress={signOut}
                className="flex-row items-center bg-red-500/10 border border-red-500 px-6 py-3 rounded-xl"
            >
                <LogOut size={20} color="#ef4444" style={{ marginRight: 10 }} />
                <Text className="text-red-500 font-bold">Sign Out</Text>
            </TouchableOpacity>
        </View>
    );
}
