import { Coins, Package } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { toast } from 'sonner-native';
import { supabase } from '../../lib/supabase';
import { useAuthStore } from '../../store/authStore';
import { Card } from '../../types';

const PACKS = [
    { id: 'bronze', name: 'Bronze Pack', price: 100, color: 'text-orange-400', border: 'border-orange-700' },
    { id: 'silver', name: 'Silver Pack', price: 250, color: 'text-slate-300', border: 'border-slate-400' },
    { id: 'gold', name: 'Gold Pack', price: 500, color: 'text-yellow-400', border: 'border-yellow-500' },
];

export default function Shop() {
    const { profile, refreshProfile } = useAuthStore();
    const [loading, setLoading] = useState(false);
    const [allCards, setAllCards] = useState<Card[]>([]);

    useEffect(() => {
        fetchCards();
    }, []);

    const fetchCards = async () => {
        const { data } = await supabase.from('cards').select('*');
        if (data) setAllCards(data);
    };

    const buyPack = async (pack: typeof PACKS[0]) => {
        if (!profile) return;
        if (profile.gold < pack.price) {
            toast.error('Insufficient Gold', { description: 'You need more gold to buy this pack.' });
            return;
        }

        setLoading(true);

        // 1. Deduct Gold
        const { error: goldError } = await supabase
            .from('profiles')
            .update({ gold: profile.gold - pack.price })
            .eq('id', profile.id);

        if (goldError) {
            toast.error('Transaction failed');
            setLoading(false);
            return;
        }

        // 2. Select 5 Random Cards
        // Simple logic: Pick 5 random from allCards
        // Improvement: Weighted based on pack tier
        const newCards = [];
        for (let i = 0; i < 5; i++) {
            const randomCard = allCards[Math.floor(Math.random() * allCards.length)];
            newCards.push({
                user_id: profile.id,
                card_id: randomCard.id
            });
        }

        // 3. Insert into Inventory
        const { error: cardError } = await supabase
            .from('user_cards')
            .insert(newCards);

        if (cardError) {
            toast.error('Error', { description: 'Failed to add cards to inventory.' });
        } else {
            toast.success('Pack Opened!', { description: `You received 5 new cards!` });
            await refreshProfile();
        }

        setLoading(false);
    };

    return (
        <View className="flex-1 bg-slate-950 p-6 pt-16">
            <View className="flex-row justify-between items-center mb-8">
                <Text className="text-white text-3xl font-bold">Shop</Text>
                <View className="bg-slate-900 border border-amber-500/50 px-4 py-2 rounded-full flex-row items-center">
                    <Coins size={20} color="#fbbf24" style={{ marginRight: 8 }} />
                    <Text className="text-amber-400 font-bold text-lg">{profile?.gold ?? 0}</Text>
                </View>
            </View>

            <ScrollView contentContainerStyle={{ gap: 16 }}>
                {PACKS.map((pack) => (
                    <TouchableOpacity
                        key={pack.id}
                        onPress={() => buyPack(pack)}
                        disabled={loading || allCards.length === 0}
                        className={`bg-slate-900 p-6 rounded-2xl border-2 ${pack.border} items-center`}
                    >
                        <View className="bg-slate-800 p-4 rounded-full mb-4">
                            <Package size={48} color={pack.id === 'gold' ? '#facc15' : pack.id === 'silver' ? '#cbd5e1' : '#fb923c'} />
                        </View>
                        <Text className={`text-2xl font-bold mb-2 ${pack.color}`}>{pack.name}</Text>
                        <Text className="text-slate-400 mb-4">Contains 5 cards</Text>

                        <View className="bg-slate-950 px-6 py-2 rounded-full border border-slate-700 flex-row items-center">
                            <Coins size={16} color="#fbbf24" style={{ marginRight: 6 }} />
                            <Text className="text-white font-bold">{pack.price}</Text>
                        </View>
                    </TouchableOpacity>
                ))}
            </ScrollView>
        </View>
    );
}
