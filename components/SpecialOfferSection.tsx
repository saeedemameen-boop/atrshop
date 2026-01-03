"use client";

import React, { useState } from "react";
import { ShoppingCart, Check } from "lucide-react";

const PRODUCTS = [
    {
        id: 1,
        name: "عطر آکوا دی جیو مردانه آکوا دی جیو",
        title: "عطر آکوا دی جیو مردانه آکوا دی جیو",
        brand: "Acqua Di Gio",
        features: ["نوع رایحه: شیرین و گرم", "ساختار رایحه: چوب، گیاهان معطر، گل و چرم", "نت ابتدایی: هل و عرق نیشکر"],
        description: "ادو پرفیوم‌ها که با نماد اختصاری EDP شناخته می‌شوند را ترکیب آب با اسانس معطر می‌گویند. در واقع ادو پرفیوم‌ها همان ترکیب عطر را دارد با این تفاوت که مقدار اسانس معطر آن ۱۵ تا ۲۰ درصد است و الکل و آب بیشتری دارد. پس ادو پرفیوم‌ها حدود ۵ تا ۸ ساعت ماندگاری دارند و قیمت مناسب‌تری از عطر خالص دارند.",
        originalPrice: 750000,
        discountedPrice: 620000,
        discountPercent: 17
    },
    { id: 2, name: "عطر ادکلن مردانه بلود شنل", title: "عطر ادکلن مردانه بلود شنل", brand: "Chanel", features: [], description: "", originalPrice: 0, discountedPrice: 0, discountPercent: 0 },
    { id: 3, name: "ادکلن ورساچه مردانه", title: "ادکلن ورساچه مردانه", brand: "Versace", features: [], description: "", originalPrice: 0, discountedPrice: 0, discountPercent: 0 },
    { id: 4, name: "ادو تویلت گوچی", title: "ادو تویلت گوچی", brand: "Gucci", features: [], description: "", originalPrice: 0, discountedPrice: 0, discountPercent: 0 },
    { id: 5, name: "عطر مردانه کارولینا", title: "عطر مردانه کارولینا", brand: "Carolina Herrera", features: [], description: "", originalPrice: 0, discountedPrice: 0, discountPercent: 0 },
];

export default function SpecialOfferSection() {
    const [selectedId, setSelectedId] = useState(1);
    const selectedProduct = PRODUCTS.find(p => p.id === selectedId) || PRODUCTS[0];

    return (
        <section className="container mx-auto px-4 py-8">
            <div className="bg-white rounded-2xl shadow-soft border border-gray-100 overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-12">

                    {/* Right Sidebar: Product List (RTL: actually left side structurally in Persian) */}
                    <div className="lg:col-span-3 border-l border-gray-100 bg-gray-50/30">
                        <ul className="divide-y divide-gray-100">
                            {PRODUCTS.map(product => (
                                <li
                                    key={product.id}
                                    onClick={() => setSelectedId(product.id)}
                                    className={`cursor-pointer px-6 py-4 text-xs font-bold transition-all ${selectedId === product.id
                                            ? "bg-[#ff6b6b] text-white"
                                            : "text-text-muted hover:bg-white hover:text-primary"
                                        }`}
                                >
                                    {product.name}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Middle Content: Product Details */}
                    <div className="lg:col-span-6 p-6 md:p-8 flex flex-col">
                        <div className="bg-gray-100 rounded-lg px-4 py-3 mb-4 inline-block text-sm font-bold text-text-main text-center">
                            {selectedProduct.title}
                        </div>

                        <div className="bg-gray-50 rounded-lg px-3 py-2 mb-6 text-xs text-text-muted self-start flex gap-2">
                            <span className="text-primary font-bold">{selectedProduct.brand}</span>
                            <span>{selectedProduct.title}</span>
                        </div>

                        <ul className="space-y-3 mb-6">
                            {selectedProduct.features.map((feature, i) => (
                                <li key={i} className="flex items-center gap-2 text-xs text-text-muted">
                                    <Check className="w-3 h-3 text-primary" />
                                    {feature}
                                </li>
                            ))}
                        </ul>

                        <p className="text-[11px] leading-6 text-text-muted mb-8 text-justify">
                            {selectedProduct.description}
                        </p>

                        <div className="mt-auto pt-6 border-t border-gray-100 flex items-end justify-between">
                            <div className="flex flex-col">
                                <span className="text-[10px] text-text-muted line-through">{selectedProduct.originalPrice.toLocaleString()} تومان</span>
                                <span className="text-sm font-bold text-primary">قیمت محصول با تخفیف : {selectedProduct.discountedPrice.toLocaleString()} تومان</span>
                            </div>

                            <button className="bg-[#ff6b6b] text-white px-6 py-2 rounded-lg text-xs font-bold flex items-center gap-2 hover:bg-secondary transition-colors shadow-lg shadow-primary/20">
                                <ShoppingCart className="w-4 h-4" />
                                مشاهده و خرید
                            </button>
                        </div>
                    </div>

                    {/* Left Sidebar: Large Product Image (RTL: right side) */}
                    <div className="lg:col-span-3 p-6 flex flex-col items-center justify-center border-r border-gray-100 relative bg-white">
                        <div className="absolute top-0 right-0 bg-[#ff6b6b] text-white text-[10px] font-bold px-4 py-1.5 rounded-bl-2xl">
                            پیشنهاد ویژه
                        </div>

                        <div className="w-full aspect-[4/5] bg-gray-50 rounded-2xl mb-6 flex items-center justify-center text-text-muted font-bold opacity-30">
                            IMAGE
                        </div>

                        <div className="text-center">
                            <p className="text-[10px] text-text-muted mb-1">زمان باقی مانده تا اتمام تخفیف</p>
                            <div className="flex items-center justify-center gap-1 font-bold text-sm text-text-main">
                                <span>۰۸</span> : <span>۴۶</span> : <span>۱۲</span> : <span>۳۲۶</span>
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            {/* Discount Banner Strip beneath */}
            <div className="mt-4 bg-gray-100 rounded-xl p-3 flex justify-between items-center px-4 md:px-8 border border-gray-200">
                <span className="text-xs font-bold text-text-muted">
                    قیمت محصول : {selectedProduct.discountedPrice.toLocaleString()} تومان | <span className="text-primary text-sm font-black">٪{selectedProduct.discountPercent} تخفیف</span>
                </span>
                <span className="text-xs text-text-muted hidden md:block">فروش ویژه به مدت محدود</span>
            </div>
        </section>
    );
}
