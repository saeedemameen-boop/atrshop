"use client";

import React from "react";
import Link from "next/link";
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
    const { items, removeFromCart, updateQuantity, subtotal, clearCart } = useCart();

    if (items.length === 0) {
        return (
            <div className="container mx-auto px-4 py-20 text-center">
                <ShoppingBag className="w-20 h-20 text-gray-300 mx-auto mb-6" />
                <h1 className="text-2xl font-bold text-text-main mb-4">سبد خرید شما خالی است</h1>
                <p className="text-text-muted mb-8">محصولات مورد علاقه خود را به سبد خرید اضافه کنید</p>
                <Link href="/shop" className="bg-primary text-white px-8 py-3 rounded-btn font-bold hover:bg-secondary transition-colors inline-flex items-center gap-2">
                    <ArrowLeft className="w-4 h-4" />
                    رفتن به فروشگاه
                </Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-text-main mb-8">سبد خرید</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Cart Items */}
                <div className="lg:col-span-2 space-y-4">
                    {items.map((item) => (
                        <div key={item.id} className="bg-white rounded-card shadow-soft p-4 flex gap-4">
                            <div className="w-24 h-24 bg-gray-100 rounded-xl flex-shrink-0 flex items-center justify-center text-text-muted text-xs">
                                تصویر
                            </div>
                            <div className="flex-1">
                                <h3 className="font-bold text-text-main mb-2">{item.title}</h3>
                                <p className="text-primary font-bold">{item.price.toLocaleString()} تومان</p>
                            </div>
                            <div className="flex flex-col items-end justify-between">
                                <button
                                    onClick={() => removeFromCart(item.id)}
                                    className="text-red-400 hover:text-red-600 p-2"
                                >
                                    <Trash2 className="w-5 h-5" />
                                </button>
                                <div className="flex items-center gap-2 border rounded-lg px-2 py-1 bg-gray-50">
                                    <button
                                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                        className="p-1 hover:text-primary"
                                    >
                                        <Minus className="w-4 h-4" />
                                    </button>
                                    <span className="w-8 text-center font-bold">{item.quantity}</span>
                                    <button
                                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                        className="p-1 hover:text-primary"
                                    >
                                        <Plus className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}

                    <button
                        onClick={clearCart}
                        className="text-red-500 text-sm hover:underline"
                    >
                        حذف همه محصولات
                    </button>
                </div>

                {/* Summary */}
                <div className="lg:col-span-1">
                    <div className="bg-white rounded-card shadow-soft p-6 sticky top-24">
                        <h2 className="text-lg font-bold text-text-main mb-6 border-b pb-4">خلاصه سفارش</h2>

                        <div className="space-y-4 mb-6">
                            <div className="flex justify-between text-sm">
                                <span className="text-text-muted">جمع محصولات</span>
                                <span className="text-text-main">{subtotal.toLocaleString()} تومان</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-text-muted">هزینه ارسال</span>
                                <span className="text-green-600">رایگان</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-text-muted">تخفیف</span>
                                <span className="text-text-main">۰ تومان</span>
                            </div>
                        </div>

                        <div className="flex justify-between font-bold text-lg border-t pt-4 mb-6">
                            <span>مجموع</span>
                            <span className="text-primary">{subtotal.toLocaleString()} تومان</span>
                        </div>

                        <Link
                            href="/checkout"
                            className="block w-full bg-primary text-white text-center py-4 rounded-xl font-bold shadow-lg shadow-primary/30 hover:bg-secondary transition-colors"
                        >
                            ادامه فرآیند خرید
                        </Link>

                        <Link href="/shop" className="block text-center text-sm text-text-muted mt-4 hover:text-primary">
                            ادامه خرید
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
