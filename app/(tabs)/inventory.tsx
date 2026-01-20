import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { ActivityIndicator, FlatList, Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { supabase } from '../../lib/supabase';
import { useAuthStore } from '../../store/authStore';
import { UserCard } from '../../types';

const FILTERS = ['all', 'common', 'rare', 'epic', 'legendary'];

export default function Inventory() {
    const { user } = useAuthStore();
    const [activeFilter, setActiveFilter] = useState('all');

    const { data: cards, isLoading, refetch } = useQuery({
        queryKey: ['user_cards', user?.id],
        queryFn: async () => {
            if (!user) return [];
            const { data, error } = await supabase
                .from('user_cards')
                .select('*, card:cards(*)')
                .order('obtained_at', { ascending: false });

            if (error) throw error;
            return data as unknown as UserCard[];
        },
        enabled: !!user,
    });

    const filteredCards = cards?.filter(item => {
        if (activeFilter === 'all') return true;
        return item.card?.rarity === activeFilter;
    });

    const getRarityColor = (rarity: string) => {
        switch (rarity) {
            case 'legendary': return 'border-yellow-500 shadow-yellow-500/50';
            case 'epic': return 'border-purple-500 shadow-purple-500/50';
            case 'rare': return 'border-blue-500 shadow-blue-500/50';
            default: return 'border-slate-600';
        }
    };

    const renderCard = ({ item }: { item: UserCard }) => {
        if (!item.card) return null;
        return (
            <View className={`flex-1 m-2 aspect-[2/3] bg-slate-800 rounded-lg border-2 overflow-hidden ${getRarityColor(item.card.rarity)}`}>
                <Image
                    source={{ uri: item.card.image_url || 'https://placehold.co/400x600/333/fff?text=No+Image' }}
                    className="w-full h-full absolute opacity-60"
                    resizeMode="cover"
                />
                <View className="flex-1 justify-end p-2 bg-gradient-to-t from-slate-900/90 to-transparent">
                    <Text className="text-white font-bold text-xs" numberOfLines={1}>{item.card.name}</Text>
                    <Text className="text-xs text-slate-300 capitalize">{item.card.rarity}</Text>
                </View>
            </View>
        );
    };

    return (
        <View className="flex-1 bg-slate-950 p-4 pt-16">
            <Text className="text-white text-3xl font-bold mb-4 px-2">My Collection</Text>

            <View className="flex-row mb-4 px-2 gap-2 h-12">
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    {FILTERS.map(filter => (
                        <TouchableOpacity
                            key={filter}
                            onPress={() => setActiveFilter(filter)}
                            className={`px-4 py-2 rounded-full border ${activeFilter === filter ? 'bg-amber-500 border-amber-500' : 'bg-slate-900 border-slate-700'} mr-2`}
                        >
                            <Text className={`capitalize font-bold ${activeFilter === filter ? 'text-slate-950' : 'text-slate-400'}`}>{filter}</Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </View>

            {isLoading ? (
                <ActivityIndicator size="large" color="#fbbf24" />
            ) : (
                <FlatList
                    data={filteredCards}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={renderCard}
                    numColumns={3}
                    contentContainerStyle={{ paddingBottom: 20 }}
                    ListEmptyComponent={
                        <View className="items-center mt-20">
                            <Text className="text-slate-500">No cards yet. Go buy some packs!</Text>
                        </View>
                    }
                />
            )}
        </View>
    );
}
