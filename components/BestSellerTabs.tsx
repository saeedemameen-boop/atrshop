"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { urlFor } from "@/lib/sanity";
import Image from "next/image";

// Product Card for the Tab Section
const TabProductCard = ({ product }: { product: any }) => {
    return (
        <div className="bg-white rounded-2xl p-4 relative group hover:-translate-y-1 transition-transform duration-300 flex flex-col border border-gray-100 shadow-soft">
            {/* Labels */}
            <div className="absolute top-4 left-4 z-10 flex flex-col gap-1">
                {product.discountPrice && <span className="bg-[#ff6b6b] text-white text-[10px] font-bold px-2 py-0.5 rounded">حراج</span>}
            </div>
            <div className="absolute top-4 right-4 z-10 flex flex-col gap-1">
                {product.isNew && <span className="bg-[#4cd137] text-white text-[10px] font-bold px-2 py-0.5 rounded">جدید</span>}
            </div>

            {/* Image */}
            <div className="aspect-square relative mb-4 flex items-center justify-center p-2">
                {product.images && product.images[0] ? (
                    <Image
                        src={urlFor(product.images[0]).url()}
                        alt={product.title}
                        fill
                        className="object-contain p-2"
                    />
                ) : (
                    <div className="relative w-full h-full bg-gray-50 rounded-xl overflow-hidden flex items-center justify-center text-text-muted">
                        <div className="flex flex-col items-center">
                            <span className="text-2xl opacity-10 font-bold">IMAGE</span>
                            <span className="text-[10px] opacity-20 mt-2">دمو</span>
                        </div>
                    </div>
                )}
            </div>

            {/* Content */}
            <div className="text-center flex-1 flex flex-col">
                <h3 className="text-sm font-bold text-text-main mb-3 h-10 overflow-hidden line-clamp-2 leading-5">
                    {product.title}
                </h3>

                <div className="mt-auto space-y-3">
                    {/* Price */}
                    <div className="flex flex-col items-center">
                        {product.discountPrice ? (
                            <>
                                <span className="text-xs text-text-muted line-through opacity-60">
                                    {(product.price || 0).toLocaleString()} تومان
                                </span>
                                <span className="text-lg font-bold text-[#ff6b6b]">
                                    {(product.discountPrice || 0).toLocaleString()} تومان
                                </span>
                            </>
                        ) : (
                            <span className="text-lg font-bold text-text-main">
                                {(product.price || 0).toLocaleString()} تومان
                            </span>
                        )}
                    </div>

                    {/* Progress Bar (Mock) */}
                    <div className="w-full">
                        <div className="flex justify-between text-[10px] text-text-muted mb-1 px-1">
                            <span>فروش رفته: {Math.floor(Math.random() * 20 + 5)}</span>
                        </div>
                        <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-[#ff6b6b] rounded-full transition-all duration-500"
                                style={{ width: `${Math.floor(Math.random() * 50 + 40)}%` }}
                            ></div>
                        </div>
                    </div>

                    {/* Miniature Countdown for each card (Mock) */}
                    <div className="flex items-center justify-center gap-2 text-center pt-2 border-t border-gray-50">
                        <div className="flex flex-col">
                            <span className="text-base font-bold text-text-main">{Math.floor(Math.random() * 60)}</span>
                            <span className="text-[8px] text-text-muted">ثانیه</span>
                        </div>
                        <span className="text-gray-300 pb-1">:</span>
                        <div className="flex flex-col">
                            <span className="text-base font-bold text-text-main">{Math.floor(Math.random() * 60)}</span>
                            <span className="text-[8px] text-text-muted">دقیقه</span>
                        </div>
                        <span className="text-gray-300 pb-1">:</span>
                        <div className="flex flex-col">
                            <span className="text-base font-bold text-text-main">{Math.floor(Math.random() * 24)}</span>
                            <span className="text-[8px] text-text-muted">ساعت</span>
                        </div>
                    </div>
                </div>
            </div>
            <Link href={product.slug?.current ? `/product/${product.slug.current}` : "/shop"} className="absolute inset-0 z-20"></Link>
        </div>
    );
};

const MOCK_PRODUCTS = Array.from({ length: 5 }).map((_, i) => ({
    _id: `tab-mock-${i}`,
    title: `عطر پرفروش شماره ${i + 1} (نسخه دمو)`,
    price: 3500000 + i * 500000,
    category: i % 2 === 0 ? "زنانه" : "مردانه",
    isNew: i === 0,
    images: null
}));

export default function BestSellerTabs({ products = [] }: { products: any[] }) {
    const [activeTab, setActiveTab] = useState("all");
    const displayProducts = products.length > 0 ? products : MOCK_PRODUCTS;

    // Extract unique categories from products
    const categories = ["all", ...new Set(displayProducts.map(p => p.category).filter(Boolean))];

    const currentProducts = activeTab === "all"
        ? displayProducts
        : displayProducts.filter(p => p.category === activeTab);

    return (
        <section className="container mx-auto px-4 py-12">
            {/* Header / Tabs Row */}
            <div className="flex items-center justify-between mb-8 border-b border-gray-100 pb-2 flex-wrap gap-4">

                {/* Right: Arrows */}
                <div className="flex items-center gap-2">
                    <button className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-text-muted hover:border-primary hover:text-primary transition-colors">
                        <ChevronRight className="w-4 h-4" />
                    </button>
                    <button className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-text-muted hover:border-primary hover:text-primary transition-colors">
                        <ChevronLeft className="w-4 h-4" />
                    </button>
                </div>

                {/* Left: Tabs and Title */}
                <div className="flex items-center gap-8 flex-1 md:flex-none justify-end">
                    <div className="flex items-center gap-6 overflow-x-auto pb-1 scrollbar-hide">
                        {categories.map((cat: any) => (
                            <button
                                key={cat}
                                onClick={() => setActiveTab(cat)}
                                className={`text-xs md:text-sm font-bold transition-colors relative pb-2 whitespace-nowrap ${activeTab === cat ? "text-text-main" : "text-text-muted hover:text-text-main"
                                    }`}
                            >
                                {cat === "all" ? "همه محصولات" : cat}
                                {activeTab === cat && (
                                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#ff6b6b]"></span>
                                )}
                            </button>
                        ))}
                    </div>

                    <div className="flex items-center gap-3">
                        <h2 className="text-xl md:text-2xl font-bold text-text-main flex items-center gap-1">
                            <span className="text-text-muted inline-block ml-1">محصولات</span>
                            <span className="relative">
                                پرفروش ترین
                                <span className="absolute -bottom-1 left-0 w-full h-1 bg-[#fca5a5] -z-10 opacity-60"></span>
                            </span>
                        </h2>
                        <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
                    </div>
                </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {currentProducts.slice(0, 10).map((product: any) => (
                    <TabProductCard key={product._id} product={product} />
                ))}
            </div>
        </section>
    );
}
