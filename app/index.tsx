import { ActivityIndicator, View } from 'react-native'; // Temporary loading while redirect logic takes over
export default function Index() {
    return (
        <View className="flex-1 justify-center items-center bg-slate-950">
            <ActivityIndicator size="large" color="#fbbf24" />
        </View>
    );
}
