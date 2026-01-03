"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { X, Trash2, Plus, Minus } from "lucide-react";
import { useUI } from "@/context/UIContext";
import { useCart } from "@/context/CartContext";

export default function CartModal() {
    const { isCartOpen, toggleCart } = useUI();
    const { items, removeFromCart, updateQuantity, subtotal, itemCount } = useCart();

    return (
        <>
            {/* Overlay */}
            <div
                className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-[60] transition-opacity duration-300 ${isCartOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
                onClick={toggleCart}
            ></div>

            {/* Sidebar Panel */}
            <div className={`fixed top-0 left-0 h-full w-full max-w-sm bg-white z-[70] shadow-2xl transition-transform duration-300 ease-out transform ${isCartOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="flex flex-col h-full">
                    {/* Header */}
                    <div className="p-4 border-b border-gray-100 flex items-center justify-between">
                        <h2 className="font-bold text-lg text-text-main">سبد خرید ({itemCount})</h2>
                        <button onClick={toggleCart} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                            <X className="w-5 h-5 text-gray-500" />
                        </button>
                    </div>

                    {/* Items */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4">
                        {items.length === 0 ? (
                            <div className="text-center text-text-muted mt-10">
                                <p className="mb-4">سبد خرید شما خالی است</p>
                                <Link
                                    href="/shop"
                                    onClick={toggleCart}
                                    className="text-primary hover:underline"
                                >
                                    مشاهده محصولات
                                </Link>
                            </div>
                        ) : (
                            items.map((item) => (
                                <div key={item.id} className="flex gap-4 border-b border-gray-50 pb-4">
                                    <div className="w-20 h-20 rounded-lg flex-shrink-0 flex items-center justify-center text-[10px] text-text-muted bg-gray-100 relative overflow-hidden">
                                        {item.image ? (
                                            <Image src={item.image} alt={item.title} fill className="object-contain p-2" />
                                        ) : (
                                            "تصویر"
                                        )}
                                    </div>
                                    <div className="flex-1 flex flex-col justify-between">
                                        <h3 className="font-bold text-sm text-text-main line-clamp-1">{item.title}</h3>
                                        <div className="flex items-center justify-between mt-2">
                                            <span className="text-primary font-bold text-sm">{item.price.toLocaleString()}</span>
                                            <div className="flex items-center gap-3">
                                                <div className="flex items-center border rounded px-2 bg-gray-50">
                                                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="text-xs p-1">
                                                        <Minus className="w-3 h-3" />
                                                    </button>
                                                    <span className="text-xs px-2">{item.quantity}</span>
                                                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="text-xs p-1">
                                                        <Plus className="w-3 h-3" />
                                                    </button>
                                                </div>
                                                <button onClick={() => removeFromCart(item.id)} className="text-red-400 hover:text-red-600">
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    {/* Footer */}
                    {items.length > 0 && (
                        <div className="p-4 border-t border-gray-100 bg-gray-50">
                            <div className="flex justify-between items-center mb-4">
                                <span className="text-text-muted font-bold">جمع کل:</span>
                                <span className="text-xl font-bold text-text-main">{subtotal.toLocaleString()} تومان</span>
                            </div>
                            <div className="flex gap-2">
                                <Link
                                    href="/checkout"
                                    onClick={toggleCart}
                                    className="flex-1 bg-primary text-white py-3 rounded-lg font-bold shadow-lg shadow-primary/20 hover:bg-secondary transition-colors text-sm text-center"
                                >
                                    تکمیل خرید
                                </Link>
                                <Link
                                    href="/cart"
                                    onClick={toggleCart}
                                    className="px-4 py-3 border border-gray-300 rounded-lg font-bold text-text-main hover:bg-white transition-colors text-sm"
                                >
                                    مشاهده سبد
                                </Link>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}
