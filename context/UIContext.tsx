"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

interface UIContextType {
    isCartOpen: boolean;
    toggleCart: () => void;
    isAuthOpen: boolean;
    toggleAuth: () => void;
    closeAll: () => void;
}

const UIContext = createContext<UIContextType | undefined>(undefined);

export function UIProvider({ children }: { children: ReactNode }) {
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [isAuthOpen, setIsAuthOpen] = useState(false);

    const toggleCart = () => setIsCartOpen(prev => !prev);
    const toggleAuth = () => setIsAuthOpen(prev => !prev);
    const closeAll = () => {
        setIsCartOpen(false);
        setIsAuthOpen(false);
    };

    return (
        <UIContext.Provider value={{ isCartOpen, toggleCart, isAuthOpen, toggleAuth, closeAll }}>
            {children}
        </UIContext.Provider>
    );
}

export function useUI() {
    const context = useContext(UIContext);
    if (context === undefined) {
        throw new Error("useUI must be used within a UIProvider");
    }
    return context;
}
