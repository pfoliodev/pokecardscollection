import { Session, User } from '@supabase/supabase-js'
import { create } from 'zustand'
import { supabase } from '../lib/supabase'
import { Profile } from '../types'

interface AuthState {
    session: Session | null
    user: User | null
    profile: Profile | null
    setSession: (session: Session | null) => void
    setProfile: (profile: Profile | null) => void
    signOut: () => Promise<void>
    refreshProfile: () => Promise<void>
}

export const useAuthStore = create<AuthState>((set, get) => ({
    session: null,
    user: null,
    profile: null,
    setSession: (session) => {
        set({ session, user: session?.user ?? null })
        if (session?.user) {
            get().refreshProfile()
        } else {
            set({ profile: null })
        }
    },
    setProfile: (profile) => set({ profile }),
    signOut: async () => {
        await supabase.auth.signOut()
        set({ session: null, user: null, profile: null })
    },
    refreshProfile: async () => {
        const { user } = get()
        if (!user) return

        const { data } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', user.id)
            .single()

        if (data) {
            set({ profile: data })
        }
    }
}))
