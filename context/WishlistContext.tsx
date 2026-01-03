"use client";

import React, { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { useAuth } from "./AuthContext";
import { supabase } from "@/lib/supabase";

export interface WishlistItem {
    id: string; // Sanity product ID
    title: string;
    price: number;
    image?: string;
}

interface WishlistContextType {
    items: WishlistItem[];
    addToWishlist: (item: WishlistItem) => Promise<void>;
    removeFromWishlist: (id: string) => Promise<void>;
    isInWishlist: (id: string) => boolean;
    itemCount: number;
    loading: boolean;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export function WishlistProvider({ children }: { children: ReactNode }) {
    const [items, setItems] = useState<WishlistItem[]>([]);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();

    // Initial load
    useEffect(() => {
        const loadWishlist = async () => {
            setLoading(true);
            if (user) {
                // Load from Supabase
                const { data, error } = await supabase
                    .from('wishlists')
                    .select('product_id');

                if (!error && data) {
                    // For now, we only store IDs in DB, we might need a way to fetch titles/prices/images
                    // Or we could store the full object as JSONB if needed.
                    // Let's assume matches for Sanity IDs
                    setItems(data.map(d => ({ id: d.product_id, title: "", price: 0 })));
                    // Note: In a real production app, you'd fetch the product details from Sanity based on these IDs
                }
            } else {
                // Load from localStorage for guests
                const saved = localStorage.getItem('wishlist');
                if (saved) {
                    setItems(JSON.parse(saved));
                }
            }
            setLoading(false);
        };

        loadWishlist();
    }, [user]);

    // Save Guest items to localStorage
    useEffect(() => {
        if (!user) {
            localStorage.setItem('wishlist', JSON.stringify(items));
        }
    }, [items, user]);

    const addToWishlist = async (item: WishlistItem) => {
        if (items.find(i => i.id === item.id)) return;

        if (user) {
            const { error } = await supabase
                .from('wishlists')
                .insert({ user_id: user.id, product_id: item.id });

            if (error) {
                console.error("Error adding to wishlist:", error);
                return;
            }
        }

        setItems(prev => [...prev, item]);
    };

    const removeFromWishlist = async (id: string) => {
        if (user) {
            const { error } = await supabase
                .from('wishlists')
                .delete()
                .match({ user_id: user.id, product_id: id });

            if (error) {
                console.error("Error removing from wishlist:", error);
                return;
            }
        }
        setItems(prev => prev.filter(i => i.id !== id));
    };

    const isInWishlist = (id: string) => items.some(i => i.id === id);

    const itemCount = items.length;

    return (
        <WishlistContext.Provider value={{ items, addToWishlist, removeFromWishlist, isInWishlist, itemCount, loading }}>
            {children}
        </WishlistContext.Provider>
    );
}

export function useWishlist() {
    const context = useContext(WishlistContext);
    if (!context) {
        throw new Error("useWishlist must be used within a WishlistProvider");
    }
    return context;
}
