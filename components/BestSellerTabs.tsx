"use client";

import React, { useState } from "react";
import { ShoppingCart, Heart } from "lucide-react";

export default function BestSellerTabs() {
    const [activeTab, setActiveTab] = useState("all");

    const products = [1, 2, 3, 4, 5, 6, 7, 8]; // Placeholder data

    return (
        <section className="container mx-auto px-4 py-16">
            <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-text-main mb-2">پرفروش‌ترین‌ها</h2>
                <div className="flex justify-center gap-4 mt-6 text-sm font-medium text-text-muted">
                    {["همه", "مردانه", "زنانه", "اسپرت"].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`pb-2 border-b-2 transition-colors ${activeTab === tab ? "border-primary text-primary" : "border-transparent hover:text-text-main"
                                }`}
                        >
                            {tab === "all" ? "همه محصولات" : `عطر ${tab}`}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {products.map((p) => (
                    <div key={p} className="bg-white rounded-card p-4 shadow-soft hover:shadow-lg transition-all group relative">
                        <div className="absolute top-4 left-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col gap-2">
                            <button className="bg-white p-2 rounded-full shadow-md text-text-muted hover:text-primary">
                                <Heart className="w-4 h-4" />
                            </button>
                        </div>
                        <div className="bg-gray-100 aspect-square rounded-lg mb-4 flex items-center justify-center text-text-muted">
                            محصول {p}
                        </div>
                        <h3 className="font-bold text-text-main mb-1 text-sm md:text-base">عطر شانل مدل نامبر ۵</h3>
                        <span className="text-xs text-text-muted block mb-3">زنانه - ۱۰۰ میل</span>
                        <div className="flex items-center justify-between">
                            <span className="text-primary font-bold">۵,۴۰۰,۰۰۰</span>
                            <button className="bg-primary text-white p-2 rounded-full hover:bg-secondary transition-colors">
                                <ShoppingCart className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
