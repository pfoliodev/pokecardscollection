export interface Profile {
    id: string;
    username: string | null;
    avatar_url: string | null;
    gold: number;
}

export interface Card {
    id: number;
    name: string;
    image_url: string | null;
    description: string | null;
    rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

export interface UserCard {
    id: number;
    user_id: string;
    card_id: number;
    obtained_at: string;
    cards?: Card; // Joined data (note plural 'cards' if using supabase join, usually singular 'card' but supabase returns as table name usually unless aliased)
}
