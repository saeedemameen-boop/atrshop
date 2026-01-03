"use client";

import React from "react";
import Link from "next/link";
import { Heart, ShoppingCart } from "lucide-react";
import { urlFor } from "@/lib/sanity";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useToast } from "@/components/Toast";

interface ProductCardProps {
    id: string;
    title: string;
    price: number;
    discountPrice?: number;
    images?: any[];
    isNew?: boolean;
    slug?: { current: string };
}

export default function ProductCard({ id, title, price, discountPrice, images, isNew, slug }: ProductCardProps) {
    const mainImage = images && images[0];
    const itemSlug = slug?.current || id;

    const { addToCart } = useCart();
    const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
    const { addToast } = useToast();

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        addToCart({ id, title, price: discountPrice || price, image: mainImage ? urlFor(mainImage).url() : undefined });
        addToast(`${title} به سبد خرید اضافه شد`, "success");
    };

    const handleToggleWishlist = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (isInWishlist(id)) {
            removeFromWishlist(id);
            addToast("از علاقه‌مندی‌ها حذف شد", "info");
        } else {
            addToWishlist({ id, title, price: discountPrice || price, image: mainImage ? urlFor(mainImage).url() : undefined });
            addToast("به علاقه‌مندی‌ها اضافه شد", "success");
        }
    };

    return (
        <div className="group bg-white rounded-card p-4 border border-gray-100 shadow-soft hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden h-full flex flex-col">
            {/* Labels */}
            <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
                {discountPrice && (
                    <span className="bg-[#ff6b6b] text-white text-[10px] font-bold px-2 py-1 rounded">
                        حراج
                    </span>
                )}
                {isNew && (
                    <span className="bg-[#4cd137] text-white text-[10px] font-bold px-2 py-1 rounded">
                        جدید
                    </span>
                )}
            </div>

            {/* Image */}
            <Link href={`/product/${itemSlug}`} className="block">
                <div className="bg-gray-50 aspect-square rounded-xl mb-4 flex items-center justify-center text-text-muted group-hover:bg-gray-100 transition-colors relative overflow-hidden">
                    {mainImage ? (
                        <Image
                            src={urlFor(mainImage).url()}
                            alt={title}
                            fill
                            className="object-contain p-4 group-hover:scale-110 transition-transform duration-500"
                        />
                    ) : (
                        <span className="text-sm">تصویر محصول</span>
                    )}
                </div>
            </Link>

            {/* Info */}
            <div className="space-y-2 mt-auto">
                <Link href={`/product/${itemSlug}`} className="block">
                    <h3 className="font-bold text-text-main text-sm md:text-base line-clamp-2 min-h-[40px] hover:text-primary transition-colors">{title}</h3>
                </Link>
                <div className="flex flex-col">
                    {discountPrice ? (
                        <>
                            <span className="text-text-muted text-xs line-through">{price.toLocaleString()} تومان</span>
                            <span className="text-[#ff6b6b] font-bold text-lg">{discountPrice.toLocaleString()} <span className="text-xs font-normal">تومان</span></span>
                        </>
                    ) : (
                        <span className="text-text-main font-bold text-lg">{price.toLocaleString()} <span className="text-xs font-normal">تومان</span></span>
                    )}
                </div>
            </div>

            {/* Hover Actions */}
            <div className="absolute bottom-20 left-0 right-0 z-20 flex justify-center gap-3 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                <button
                    onClick={handleAddToCart}
                    className="bg-primary text-white p-2 rounded-full shadow-lg hover:bg-opacity-90 transition-all"
                >
                    <ShoppingCart className="w-5 h-5" />
                </button>
                <button
                    onClick={handleToggleWishlist}
                    className={`bg-white p-2 rounded-full shadow-lg hover:text-primary transition-all ${isInWishlist(id) ? 'text-[#ff6b6b]' : 'text-text-muted'}`}
                >
                    <Heart className={`w-5 h-5 ${isInWishlist(id) ? 'fill-current' : ''}`} />
                </button>
            </div>
        </div>
    );
}
