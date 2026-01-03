"use client";

import React, { useState, useEffect } from "react";
import { Filter, Check, X, SlidersHorizontal, ArrowDownWideArrow } from "lucide-react";
import ProductCard from "@/components/ProductCard";

interface ShopClientProps {
    initialProducts: any[];
    categories: any[];
    brands: any[];
}

export default function ShopClient({ initialProducts, categories, brands }: ShopClientProps) {
    const [products, setProducts] = useState(initialProducts);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [sortOption, setSortOption] = useState("newest");
    const [itemsPerPage, setItemsPerPage] = useState(12);

    // Filter States
    const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
    const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
    const [priceRange, setPriceRange] = useState([0, 50000000]);

    // Filtering Logic
    useEffect(() => {
        let filtered = [...initialProducts];

        if (selectedCategories.length > 0) {
            filtered = filtered.filter(p => selectedCategories.includes(p.categorySlug));
        }

        if (selectedBrands.length > 0) {
            filtered = filtered.filter(p => selectedBrands.includes(p.brand));
        }

        filtered = filtered.filter(p => {
            const price = p.discountPrice || p.price;
            return price >= priceRange[0] && price <= priceRange[1];
        });

        // Sorting
        if (sortOption === "cheapest") {
            filtered.sort((a, b) => (a.discountPrice || a.price) - (b.discountPrice || b.price));
        } else if (sortOption === "expensive") {
            filtered.sort((a, b) => (b.discountPrice || b.price) - (a.discountPrice || a.price));
        } else if (sortOption === "newest") {
            filtered.sort((a, b) => b._id.localeCompare(a._id));
        }

        setProducts(filtered);
    }, [selectedCategories, selectedBrands, priceRange, sortOption, initialProducts]);

    const toggleFilter = (type: 'category' | 'brand', value: string) => {
        if (type === 'category') {
            setSelectedCategories(prev =>
                prev.includes(value) ? prev.filter(c => c !== value) : [...prev, value]
            );
        } else {
            setSelectedBrands(prev =>
                prev.includes(value) ? prev.filter(b => b !== value) : [...prev, value]
            );
        }
    };

    const clearAllFilters = () => {
        setSelectedCategories([]);
        setSelectedBrands([]);
        setPriceRange([0, 50000000]);
    };

    return (
        <div className="flex flex-col lg:flex-row gap-10 relative">
            {/* Sidebar Overlay (Mobile) */}
            <div
                className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] transition-opacity lg:hidden ${isSidebarOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
                onClick={() => setIsSidebarOpen(false)}
            ></div>

            {/* Sidebar / Filter Panel */}
            <aside className={`fixed top-0 right-0 h-full w-[85%] max-w-sm bg-white z-[70] p-8 shadow-2xl transition-transform duration-500 lg:static lg:h-auto lg:w-1/4 lg:shadow-none lg:bg-transparent lg:p-0 lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                <div className="flex justify-between items-center mb-8 lg:hidden">
                    <h2 className="text-2xl font-black text-text-main">فیلترهای پیشرفته</h2>
                    <button onClick={() => setIsSidebarOpen(false)} className="p-2 bg-gray-100 rounded-full"><X className="w-5 h-5" /></button>
                </div>

                <div className="sticky top-40 space-y-10">
                    {/* Clear Button */}
                    {(selectedCategories.length > 0 || selectedBrands.length > 0) && (
                        <button
                            onClick={clearAllFilters}
                            className="bg-red-50 text-red-500 w-full py-3 rounded-xl text-xs font-bold hover:bg-red-500 hover:text-white transition-all flex items-center justify-center gap-2"
                        >
                            <X className="w-4 h-4" />
                            پاک کردن تمام فیلترها
                        </button>
                    )}

                    {/* Categories */}
                    <div className="bg-white lg:bg-transparent p-6 lg:p-0 rounded-2xl shadow-soft lg:shadow-none border border-gray-50 lg:border-0">
                        <h3 className="font-black text-text-main mb-6 text-lg relative inline-block">
                            دسته‌بندی رایحه
                            <span className="absolute -bottom-1 right-0 w-8 h-1 bg-primary rounded-full"></span>
                        </h3>
                        <div className="space-y-4">
                            {categories.map(cat => (
                                <label key={cat._id} className="flex items-center group cursor-pointer">
                                    <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all duration-300 mr-2 ${selectedCategories.includes(cat.slug.current) ? 'bg-primary border-primary text-white scale-110' : 'border-gray-200 bg-white group-hover:border-primary/50'}`}>
                                        {selectedCategories.includes(cat.slug.current) && <Check className="w-4 h-4 stroke-[3px]" />}
                                    </div>
                                    <input type="checkbox" className="hidden" onChange={() => toggleFilter('category', cat.slug.current)} />
                                    <span className={`text-sm font-bold transition-all ${selectedCategories.includes(cat.slug.current) ? 'text-text-main' : 'text-text-muted group-hover:text-primary'}`}>
                                        {cat.title}
                                    </span>
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Brands */}
                    <div className="bg-white lg:bg-transparent p-6 lg:p-0 rounded-2xl shadow-soft lg:shadow-none border border-gray-50 lg:border-0">
                        <h3 className="font-black text-text-main mb-6 text-lg relative inline-block">
                            برندها
                            <span className="absolute -bottom-1 right-0 w-8 h-1 bg-primary rounded-full"></span>
                        </h3>
                        <div className="grid grid-cols-1 gap-4 max-h-[300px] overflow-y-auto pr-2 scrollbar-thin">
                            {brands.map(brand => (
                                <label key={brand._id} className="flex items-center group cursor-pointer">
                                    <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all duration-300 mr-2 ${selectedBrands.includes(brand.title) ? 'bg-primary border-primary text-white scale-110' : 'border-gray-200 bg-white group-hover:border-primary/50'}`}>
                                        {selectedBrands.includes(brand.title) && <Check className="w-4 h-4 stroke-[3px]" />}
                                    </div>
                                    <input type="checkbox" className="hidden" onChange={() => toggleFilter('brand', brand.title)} />
                                    <span className={`text-sm font-bold transition-all ${selectedBrands.includes(brand.title) ? 'text-text-main' : 'text-text-muted group-hover:text-primary'}`}>
                                        {brand.title}
                                    </span>
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Price Range */}
                    <div className="bg-white lg:bg-transparent p-6 lg:p-0 rounded-2xl shadow-soft lg:shadow-none border border-gray-50 lg:border-0">
                        <h3 className="font-black text-text-main mb-6 text-lg relative inline-block">
                            محدوده قیمت
                            <span className="absolute -bottom-1 right-0 w-8 h-1 bg-primary rounded-full"></span>
                        </h3>
                        <div className="space-y-6">
                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1">
                                    <span className="text-[10px] font-bold text-text-muted">از</span>
                                    <input
                                        type="number"
                                        value={priceRange[0]}
                                        onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                                        className="w-full bg-gray-50 border border-gray-100 rounded-xl p-3 text-xs font-black focus:border-primary transition-all outline-none"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <span className="text-[10px] font-bold text-text-muted">تا</span>
                                    <input
                                        type="number"
                                        value={priceRange[1]}
                                        onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                                        className="w-full bg-gray-50 border border-gray-100 rounded-xl p-3 text-xs font-black focus:border-primary transition-all outline-none"
                                    />
                                </div>
                            </div>
                            <p className="text-[10px] text-center text-text-muted font-bold italic">قیمت‌ها به واحد «تومان» محاسبه می‌شود</p>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Product Grid & Toolbar */}
            <main className="flex-1">
                {/* Desktop Toolbar */}
                <div className="bg-white p-5 rounded-3xl shadow-soft border border-gray-50 flex flex-col md:flex-row items-center justify-between gap-6 mb-10">
                    <div className="flex items-center gap-4 w-full md:w-auto">
                        <button
                            onClick={() => setIsSidebarOpen(true)}
                            className="lg:hidden flex items-center gap-3 bg-primary text-white px-6 py-3 rounded-2xl text-sm font-bold shadow-lg shadow-primary/20 active:scale-95 transition-all"
                        >
                            <SlidersHorizontal className="w-5 h-5" />
                            فیلترها
                        </button>
                        <div className="flex items-center gap-3 bg-gray-50 px-4 py-2 rounded-2xl border border-gray-100 flex-1 md:flex-none">
                            <ArrowDownWideArrow className="w-5 h-5 text-primary" />
                            <select
                                value={sortOption}
                                onChange={(e) => setSortOption(e.target.value)}
                                className="bg-transparent text-sm font-black text-text-main outline-none cursor-pointer"
                            >
                                <option value="newest">جدیدترین</option>
                                <option value="expensive">گران‌ترین</option>
                                <option value="cheapest">ارزان‌ترین</option>
                            </select>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 bg-gray-50 px-4 py-2 rounded-2xl border border-gray-100">
                        <span className="text-xs font-bold text-text-muted">تعداد در صفحه:</span>
                        <div className="flex gap-2">
                            {[12, 24, 48].map(num => (
                                <button
                                    key={num}
                                    onClick={() => setItemsPerPage(num)}
                                    className={`w-8 h-8 rounded-lg text-[10px] font-black transition-all ${itemsPerPage === num ? 'bg-primary text-white shadow-md' : 'text-text-muted hover:text-primary'}`}
                                >
                                    {num}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Status Bar */}
                <div className="flex justify-between items-center mb-8 px-2">
                    <p className="text-sm font-bold text-text-muted">
                        نمایش <span className="text-text-main">{Math.min(itemsPerPage, products.length)}</span> از <span className="text-text-main">{products.length}</span> عطر موجود
                    </p>
                    {products.length > 0 && (
                        <div className="flex gap-2">
                            {/* Tags for active filters could go here */}
                        </div>
                    )}
                </div>

                {/* Grid */}
                {products.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-5 duration-700">
                        {products.slice(0, itemsPerPage).map((product) => (
                            <ProductCard
                                key={product._id}
                                id={product._id}
                                title={product.title}
                                price={product.price}
                                discountPrice={product.discountPrice}
                                isNew={product.isNew}
                                images={product.images}
                                slug={product.slug}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-32 bg-white rounded-[40px] border-4 border-dashed border-gray-50 flex flex-col items-center">
                        <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                            <X className="w-12 h-12 text-gray-200" />
                        </div>
                        <h3 className="text-2xl font-black text-text-main mb-3">یافت نشد!</h3>
                        <p className="text-text-muted font-medium mb-10">عطری با این مشخصات در فروشگاه موجود نیست.</p>
                        <button
                            onClick={clearAllFilters}
                            className="bg-primary text-white px-10 py-3 rounded-2xl font-black shadow-xl shadow-primary/20 hover:scale-105 transition-all"
                        >
                            پاک کردن تمام فیلترها
                        </button>
                    </div>
                )}
            </main>
        </div>
    );
}
