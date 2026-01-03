"use client";

import React from "react";
import Link from "next/link";
import { Heart, Trash2, ShoppingCart, ArrowLeft } from "lucide-react";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/components/Toast";
import Image from "next/image";

export default function WishlistPage() {
    const { items, removeFromWishlist } = useWishlist();
    const { addToCart } = useCart();
    const { addToast } = useToast();

    const handleAddToCart = (item: typeof items[0]) => {
        addToCart({ id: item.id, title: item.title, price: item.price, image: item.image });
        addToast("محصول به سبد خرید اضافه شد", "success");
    };

    if (items.length === 0) {
        return (
            <div className="container mx-auto px-4 py-20 text-center">
                <Heart className="w-20 h-20 text-gray-300 mx-auto mb-6" />
                <h1 className="text-2xl font-bold text-text-main mb-4">لیست علاقه‌مندی شما خالی است</h1>
                <p className="text-text-muted mb-8">محصولات مورد علاقه خود را ذخیره کنید</p>
                <Link href="/shop" className="bg-primary text-white px-8 py-3 rounded-btn font-bold hover:bg-secondary transition-colors inline-flex items-center gap-2">
                    <ArrowLeft className="w-4 h-4" />
                    رفتن به فروشگاه
                </Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-text-main mb-8">علاقه‌مندی‌ها</h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {items.map((item) => (
                    <div key={item.id} className="bg-white rounded-card shadow-soft p-4 group relative flex flex-col">
                        <button
                            onClick={() => removeFromWishlist(item.id)}
                            className="absolute top-4 right-4 text-red-400 hover:text-red-600 z-10 p-1 bg-white/80 rounded-full backdrop-blur-sm"
                        >
                            <Trash2 className="w-5 h-5" />
                        </button>

                        <Link href={`/product/${item.id}`} className="block">
                            <div className="bg-gray-100 aspect-square rounded-xl mb-4 flex items-center justify-center text-text-muted relative overflow-hidden">
                                {item.image ? (
                                    <Image
                                        src={item.image}
                                        alt={item.title}
                                        fill
                                        className="object-contain p-2"
                                    />
                                ) : (
                                    "تصویر"
                                )}
                            </div>
                        </Link>

                        <h3 className="font-bold text-text-main mb-2 truncate">{item.title || "محصول ذخیره شده"}</h3>
                        <p className="text-primary font-bold mb-4 mt-auto">
                            {item.price > 0 ? `${item.price.toLocaleString()} تومان` : "قیمت نامشخص"}
                        </p>

                        <button
                            onClick={() => handleAddToCart(item)}
                            className="w-full bg-primary text-white py-2 rounded-lg font-bold hover:bg-secondary transition-colors flex items-center justify-center gap-2 mt-auto"
                        >
                            <ShoppingCart className="w-4 h-4" />
                            افزودن به سبد
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
