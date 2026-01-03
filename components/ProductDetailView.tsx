"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Star, Heart, ShoppingCart, Truck, ShieldCheck, RefreshCw, Minus, Plus, Share2 } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useToast } from "@/components/Toast";
import { urlFor } from "@/lib/sanity";
import Image from "next/image";

interface ProductDetailViewProps {
    product: any;
    relatedProducts: any[];
}

export default function ProductDetailView({ product, relatedProducts }: ProductDetailViewProps) {
    const [activeImage, setActiveImage] = useState(0);
    const [quantity, setQuantity] = useState(1);
    const [activeTab, setActiveTab] = useState("desc");
    const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] || "");

    const { addToCart } = useCart();
    const { addToWishlist, isInWishlist, removeFromWishlist } = useWishlist();
    const { addToast } = useToast();

    const handleAddToCart = () => {
        const finalPrice = product.discountPrice || product.price;
        const mainImage = product.images?.[0] ? urlFor(product.images[0]).url() : undefined;

        for (let i = 0; i < quantity; i++) {
            addToCart({
                id: product._id,
                title: product.title,
                price: finalPrice,
                image: mainImage
            });
        }
        addToast(`${quantity} عدد به سبد خرید اضافه شد`, "success");
    };

    const handleToggleWishlist = () => {
        if (isInWishlist(product._id)) {
            removeFromWishlist(product._id);
            addToast("از علاقه‌مندی‌ها حذف شد", "info");
        } else {
            const finalPrice = product.discountPrice || product.price;
            const mainImage = product.images?.[0] ? urlFor(product.images[0]).url() : undefined;

            addToWishlist({
                id: product._id,
                title: product.title,
                price: finalPrice,
                image: mainImage
            });
            addToast("به علاقه‌مندی‌ها اضافه شد", "success");
        }
    };

    return (
        <div className="container mx-auto px-4 py-8">
            {/* Breadcrumb */}
            <nav className="text-xs text-text-muted mb-8 flex gap-2">
                <Link href="/" className="hover:text-primary">خانه</Link> /
                <Link href="/shop" className="hover:text-primary">فروشگاه</Link> /
                <span className="text-text-main font-bold">{product.title}</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
                {/* Gallery Column */}
                <div className="lg:col-span-5">
                    <div className="bg-white rounded-2xl shadow-soft p-4 mb-4 relative group overflow-hidden">
                        <div className="aspect-square bg-gray-50 rounded-xl relative overflow-hidden flex items-center justify-center">
                            {product.images?.[activeImage] ? (
                                <Image
                                    src={urlFor(product.images[activeImage]).url()}
                                    alt={product.title}
                                    fill
                                    className="object-contain p-4"
                                />
                            ) : (
                                <span className="text-text-muted">بدون تصویر</span>
                            )}

                            <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
                                <button
                                    onClick={handleToggleWishlist}
                                    className={`bg-white p-2 rounded-full shadow-lg hover:text-primary transition-colors ${isInWishlist(product._id) ? 'text-[#ff6b6b]' : 'text-text-muted'}`}
                                >
                                    <Heart className={`w-5 h-5 ${isInWishlist(product._id) ? 'fill-current' : ''}`} />
                                </button>
                                <button className="bg-white p-2 rounded-full shadow-lg text-text-muted hover:text-primary transition-colors">
                                    <Share2 className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Thumbnails */}
                    <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
                        {product.images?.map((img: any, idx: number) => (
                            <div
                                key={idx}
                                onClick={() => setActiveImage(idx)}
                                className={`min-w-[80px] h-[80px] rounded-lg border-2 cursor-pointer relative overflow-hidden bg-white transition-all ${activeImage === idx ? 'border-primary shadow-md' : 'border-transparent opacity-60 hover:opacity-100 hover:border-gray-200'}`}
                            >
                                <Image
                                    src={urlFor(img).url()}
                                    alt={`${product.title} - thumb ${idx}`}
                                    fill
                                    className="object-contain p-2"
                                />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Info Column */}
                <div className="lg:col-span-7 flex flex-col">
                    <div className="mb-2">
                        {product.brand && <span className="text-primary font-bold text-sm uppercase tracking-wider">{product.brand}</span>}
                    </div>
                    <h1 className="text-2xl md:text-3xl font-bold text-text-main mb-4 leading-tight">{product.title}</h1>

                    <div className="flex items-center gap-4 mb-6 border-b border-gray-100 pb-6">
                        <div className="flex items-center text-yellow-400">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} className={`w-4 h-4 ${i < 4 ? 'fill-current' : 'text-gray-300'}`} />
                            ))}
                        </div>
                        <span className="text-sm text-text-muted">(۱۲ دیدگاه کاربر)</span>
                        <span className="text-[#4cd137] text-sm font-bold bg-[#4cd137]/10 px-2 py-1 rounded">در انبار</span>
                    </div>

                    <div className="mb-6">
                        {product.discountPrice ? (
                            <div className="flex flex-col gap-1">
                                <span className="text-text-muted text-sm line-through">{product.price.toLocaleString()} تومان</span>
                                <div className="flex items-end gap-2">
                                    <span className="text-3xl font-bold text-[#ff6b6b]">{product.discountPrice.toLocaleString()}</span>
                                    <span className="text-sm font-bold text-text-muted mb-1">تومان</span>
                                </div>
                            </div>
                        ) : (
                            <div className="flex items-end gap-2">
                                <span className="text-3xl font-bold text-text-main">{product.price.toLocaleString()}</span>
                                <span className="text-sm font-bold text-text-muted mb-1">تومان</span>
                            </div>
                        )}
                    </div>

                    <p className="text-text-muted leading-7 mb-8 text-justify">
                        {product.description}
                    </p>

                    {/* Options */}
                    <div className="mb-8 space-y-6">
                        {/* Size Selector */}
                        {product.sizes && product.sizes.length > 0 && (
                            <div>
                                <span className="block font-bold text-text-main mb-3">حجم ادکلن:</span>
                                <div className="flex gap-3">
                                    {product.sizes.map((size: string) => (
                                        <button
                                            key={size}
                                            onClick={() => setSelectedSize(size)}
                                            className={`px-5 py-2 rounded-xl border-2 font-bold transition-all ${selectedSize === size ? 'border-primary bg-primary text-white shadow-lg' : 'border-gray-100 text-text-muted hover:border-primary/50'}`}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Quantity & Add to Cart */}
                        <div className="flex flex-col sm:flex-row gap-4">
                            <div className="flex items-center border-2 border-gray-100 rounded-xl px-4 py-2 w-max bg-gray-50">
                                <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="p-1 hover:text-primary transition-colors"><Minus className="w-5 h-5" /></button>
                                <span className="w-12 text-center font-bold text-text-main text-lg">{quantity}</span>
                                <button onClick={() => setQuantity(q => q + 1)} className="p-1 hover:text-primary transition-colors"><Plus className="w-5 h-5" /></button>
                            </div>

                            <button
                                onClick={handleAddToCart}
                                className="flex-1 bg-primary text-white rounded-xl py-4 px-8 font-bold shadow-lg shadow-primary/30 hover:shadow-xl hover:-translate-y-1 active:scale-95 transition-all flex items-center justify-center gap-3 text-lg"
                            >
                                <ShoppingCart className="w-6 h-6" />
                                افزودن به سبد خرید
                            </button>
                        </div>
                    </div>

                    {/* Features List */}
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 border-t border-gray-100 pt-6">
                        <div className="flex items-center gap-2 text-[11px] font-bold text-text-muted">
                            <div className="w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center"><Truck className="w-4 h-4 text-secondary" /></div>
                            ارسال رایگان و سریع
                        </div>
                        <div className="flex items-center gap-2 text-[11px] font-bold text-text-muted">
                            <div className="w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center"><ShieldCheck className="w-4 h-4 text-secondary" /></div>
                            ضمانت اصالت ۱۰۰٪
                        </div>
                        <div className="flex items-center gap-2 text-[11px] font-bold text-text-muted">
                            <div className="w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center"><RefreshCw className="w-4 h-4 text-secondary" /></div>
                            ۷ روز ضمانت بازگشت
                        </div>
                    </div>
                </div>
            </div>

            {/* Tabs Section */}
            <div className="bg-white rounded-2xl shadow-soft p-6 md:p-10 mb-16">
                <div className="flex gap-8 border-b border-gray-100 mb-8 overflow-x-auto pb-2 md:pb-0">
                    {[
                        { id: 'desc', label: 'توضیحات محصول' },
                        { id: 'specs', label: 'مشخصات فنی' },
                        { id: 'reviews', label: 'نظرات کاربران' }
                    ].map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`font-bold text-lg pb-4 whitespace-nowrap transition-colors relative ${activeTab === tab.id ? 'text-primary' : 'text-text-muted hover:text-text-main'}`}
                        >
                            {tab.label}
                            {activeTab === tab.id && <span className="absolute bottom-0 right-0 w-full h-1 bg-primary rounded-t-full"></span>}
                        </button>
                    ))}
                </div>

                <div className="min-h-[200px]">
                    {activeTab === 'desc' && (
                        <div className="leading-8 text-text-muted text-justify">
                            <p className="mb-4">{product.description}</p>
                            {product.details && (
                                <div className="mt-6 prose prose-pink max-w-none">
                                    {/* Handle rich text if needed, or just plain text */}
                                    <p>{product.details}</p>
                                </div>
                            )}
                        </div>
                    )}
                    {activeTab === 'specs' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="flex justify-between p-4 bg-gray-50 rounded-xl">
                                <span className="text-text-muted font-bold">برند</span>
                                <span className="text-text-main font-bold">{product.brand || "—"}</span>
                            </div>
                            <div className="flex justify-between p-4 bg-gray-50 rounded-xl">
                                <span className="text-text-muted font-bold">جنسیت</span>
                                <span className="text-text-main font-bold">{product.gender === 'men' ? 'مردانه' : product.gender === 'women' ? 'زنانه' : 'یونیسکس'}</span>
                            </div>
                            <div className="flex justify-between p-4 bg-gray-50 rounded-xl">
                                <span className="text-text-muted font-bold">حجم</span>
                                <span className="text-text-main font-bold">{product.sizes?.join(' - ') || "—"}</span>
                            </div>
                            {/* Additional specs could be added here */}
                        </div>
                    )}
                    {activeTab === 'reviews' && (
                        <div>
                            <div className="bg-gray-50 p-6 rounded-2xl mb-8">
                                <h4 className="font-bold text-text-main mb-4">دیدگاه خود را بنویسید</h4>
                                <textarea className="w-full border-2 border-gray-100 rounded-xl p-4 h-32 focus:outline-none focus:border-primary/50 transition-colors bg-white" placeholder="تجربه خرید شما برای دیگران مفید است..."></textarea>
                                <button className="bg-primary text-white px-8 py-3 rounded-xl mt-4 font-bold shadow-lg shadow-primary/20 hover:bg-opacity-90 transition-all active:scale-95">ثبت نظر</button>
                            </div>
                            <div className="space-y-6">
                                <div className="text-center py-12 text-text-muted">
                                    <Star className="w-12 h-12 mx-auto mb-4 opacity-10" />
                                    <p>هنوز نظری برای این محصول ثبت نشده است.</p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Related Products */}
            {relatedProducts && relatedProducts.length > 0 && (
                <section>
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-2xl font-bold text-text-main flex items-center gap-3">
                            <span className="w-2 h-8 bg-primary rounded-full"></span>
                            محصولات مرتبط
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
                        {relatedProducts.map(p => (
                            <ProductCard
                                key={p._id}
                                id={p._id}
                                title={p.title}
                                price={p.price}
                                discountPrice={p.discountPrice}
                                isNew={p.isNew}
                                images={p.images}
                                slug={p.slug}
                            />
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
}
