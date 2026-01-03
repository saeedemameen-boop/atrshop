"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, Heart, ShoppingCart, User, Menu, X, Shuffle, Gift, ChevronDown, LogOut, Loader2 } from "lucide-react";
import { useUI } from "@/context/UIContext";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useAuth } from "@/context/AuthContext";
import { useSearch } from "@/hooks/useSearch";
import { urlFor } from "@/lib/sanity";
import Image from "next/image";

export default function Header() {
    const router = useRouter();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
    const [isSearchFocused, setIsSearchFocused] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [mounted, setMounted] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    const { toggleCart, toggleAuth } = useUI();
    const { items, subtotal } = useCart();
    const { itemCount: wishlistCount } = useWishlist();
    const { user, signOut } = useAuth();
    const { results: searchResults, loading: searchLoading } = useSearch(searchQuery);

    const searchRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        setMounted(true);
        const handleScroll = () => setIsScrolled(window.scrollY > 100);
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setIsMobileMenuOpen(false);
                setIsUserDropdownOpen(false);
                setIsSearchFocused(false);
            }
        };
        const handleClickOutside = (e: MouseEvent) => {
            if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
                setIsSearchFocused(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        window.addEventListener('keydown', handleEscape);
        document.addEventListener('mousedown', handleClickOutside);

        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('keydown', handleEscape);
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const handleSearchSubmit = (e?: React.FormEvent) => {
        if (e) e.preventDefault();
        if (searchQuery.trim()) {
            router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
            setIsSearchFocused(false);
        }
    };

    const handleSignOut = async () => {
        await signOut();
        setIsUserDropdownOpen(false);
        router.refresh();
    };

    return (
        <header className={`fixed top-0 left-0 right-0 z-50 bg-white shadow-soft transition-all duration-500 ${isScrolled ? 'translate-y-[-10px]' : ''}`}>
            {/* Top Row */}
            <div className={`border-b border-gray-100 transition-all duration-500 ${isScrolled ? 'py-2' : 'py-4'}`}>
                <div className="container mx-auto px-4">
                    <div className="flex items-center justify-between gap-4 md:gap-8">

                        {/* Right: Logo */}
                        <Link href="/" className="flex items-center gap-3 flex-shrink-0">
                            <div className={`text-primary transition-all duration-500 ${isScrolled ? 'w-8 h-8' : 'w-12 h-12'}`}>
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-full h-full">
                                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" className="text-primary/20 fill-primary/10" />
                                    <path d="M12 8a3 3 0 0 0-3 3v4a3 3 0 0 0 6 0v-4a3 3 0 0 0-3-3z" />
                                    <path d="M12 2v2" />
                                    <path d="M12 18v2" />
                                </svg>
                            </div>
                            <div className="flex flex-col">
                                <h1 className={`font-bold text-text-main leading-none mb-1 transition-all duration-500 ${isScrolled ? 'text-lg' : 'text-xl'}`}>عطر وودمارت</h1>
                                {!isScrolled && <span className="text-[10px] text-text-muted bg-gray-100 px-2 py-0.5 rounded-full w-max">اصل بخرید!!</span>}
                            </div>
                        </Link>

                        {/* Center: Search Bar */}
                        <div className="hidden md:block flex-1 max-w-2xl relative" ref={searchRef}>
                            <form onSubmit={handleSearchSubmit} className="relative group">
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onFocus={() => setIsSearchFocused(true)}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="جستجوی عطر، برند یا رایحه..."
                                    className="w-full bg-gray-50 border border-gray-100 rounded-xl pr-4 pl-12 py-3 text-sm focus:outline-none focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all font-medium"
                                />
                                <button type="submit" className="absolute left-0 top-1/2 -translate-y-1/2 h-full px-4 text-text-muted hover:text-primary transition-colors">
                                    {searchLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Search className="w-5 h-5" />}
                                </button>
                            </form>

                            {/* Live Search Results */}
                            {isSearchFocused && searchQuery.length >= 2 && (
                                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden z-[100] animate-in fade-in slide-in-from-top-4 duration-300">
                                    <div className="p-4 border-b border-gray-50 bg-gray-50/50 flex justify-between items-center">
                                        <span className="text-xs font-bold text-text-muted">نتایج موجود</span>
                                        <span className="text-[10px] text-primary">{searchResults.length} محصول پیدا شد</span>
                                    </div>
                                    <div className="max-h-[400px] overflow-y-auto">
                                        {searchLoading ? (
                                            <div className="p-8 text-center">
                                                <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto mb-2" />
                                                <p className="text-sm text-text-muted font-medium">در حال واکشی اطلاعات...</p>
                                            </div>
                                        ) : searchResults.length > 0 ? (
                                            <div className="divide-y divide-gray-50">
                                                {searchResults.map((product) => (
                                                    <Link
                                                        key={product._id}
                                                        href={`/product/${product.slug.current}`}
                                                        onClick={() => setIsSearchFocused(false)}
                                                        className="flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors group"
                                                    >
                                                        <div className="w-14 h-14 bg-gray-100 rounded-lg flex-shrink-0 relative overflow-hidden">
                                                            {product.images?.[0] ? (
                                                                <Image
                                                                    src={urlFor(product.images[0]).url()}
                                                                    alt={product.title}
                                                                    fill
                                                                    className="object-contain p-2"
                                                                />
                                                            ) : (
                                                                <Search className="w-4 h-4 text-gray-300 m-auto mt-4" />
                                                            )}
                                                        </div>
                                                        <div className="flex-1">
                                                            <h4 className="text-xs font-bold text-text-main group-hover:text-primary transition-colors">{product.title}</h4>
                                                            <div className="flex items-center gap-2 mt-1">
                                                                {product.discountPrice ? (
                                                                    <>
                                                                        <span className="text-xs font-bold text-primary">{product.discountPrice.toLocaleString()} تومان</span>
                                                                        <span className="text-[10px] text-text-muted line-through">{product.price.toLocaleString()}</span>
                                                                    </>
                                                                ) : (
                                                                    <span className="text-xs font-bold text-text-main">{product.price.toLocaleString()} تومان</span>
                                                                )}
                                                            </div>
                                                        </div>
                                                    </Link>
                                                ))}
                                            </div>
                                        ) : (
                                            <div className="p-12 text-center">
                                                <Search className="w-12 h-12 text-gray-100 mx-auto mb-4" />
                                                <p className="text-sm text-text-muted font-bold">متاسفانه محصولی پیدا نشد!</p>
                                            </div>
                                        )}
                                    </div>
                                    {searchResults.length > 0 && (
                                        <button
                                            onClick={() => handleSearchSubmit()}
                                            className="w-full py-3 bg-primary/5 text-primary text-xs font-bold hover:bg-primary hover:text-white transition-all border-t border-gray-100"
                                        >
                                            مشاهده همه نتایج
                                        </button>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Left: Actions */}
                        <div className="flex items-center gap-4 md:gap-6 flex-shrink-0">
                            <div className="flex items-center gap-3">
                                {mounted && user ? (
                                    <div className="relative">
                                        <button
                                            onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
                                            className="hidden lg:flex items-center gap-2 text-sm font-bold text-text-main hover:text-primary transition-colors"
                                        >
                                            <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
                                                <User className="w-4 h-4" />
                                            </div>
                                            <span>{user.user_metadata.full_name || user.email?.split('@')[0]}</span>
                                            <ChevronDown className="w-4 h-4" />
                                        </button>

                                        {isUserDropdownOpen && (
                                            <div className="absolute top-full left-0 mt-3 w-52 bg-white rounded-2xl shadow-2xl border border-gray-100 py-2 z-[100] animate-in fade-in slide-in-from-top-2">
                                                <Link href="/profile" className="flex items-center gap-3 px-4 py-3 text-sm font-bold text-text-main hover:bg-gray-50 hover:text-primary transition-colors">
                                                    <User className="w-4 h-4" />
                                                    پنل کاربری
                                                </Link>
                                                <Link href="/orders" className="flex items-center gap-3 px-4 py-3 text-sm font-bold text-text-main hover:bg-gray-50 hover:text-primary transition-colors">
                                                    <Gift className="w-4 h-4" />
                                                    سفارشات من
                                                </Link>
                                                <div className="border-t border-gray-50 my-1"></div>
                                                <button
                                                    onClick={handleSignOut}
                                                    className="w-full text-right px-4 py-3 text-sm font-bold text-red-500 hover:bg-red-50 flex items-center gap-3 transition-colors"
                                                >
                                                    <LogOut className="w-4 h-4" />
                                                    خروج از حساب
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                ) : (
                                    <button onClick={toggleAuth} className="hidden lg:flex items-center gap-2 text-sm font-bold text-text-main hover:text-primary transition-colors bg-gray-50 px-4 py-2 rounded-xl border border-gray-100">
                                        <User className="w-4 h-4" />
                                        <span>ورود / ثبت نام</span>
                                    </button>
                                )}

                                <span className="hidden lg:block w-px h-6 bg-gray-100 mx-1"></span>

                                {/* Wishlist */}
                                <Link href="/wishlist" className="relative group text-text-main hover:text-primary transition-colors">
                                    <Heart className="w-6 h-6" />
                                    {mounted && wishlistCount > 0 && (
                                        <span className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white text-[10px] font-bold flex items-center justify-center rounded-full animate-bounce shadow-lg shadow-red-200">
                                            {wishlistCount}
                                        </span>
                                    )}
                                </Link>

                                {/* Cart */}
                                <div className="flex items-center gap-3 cursor-pointer group" onClick={toggleCart}>
                                    <div className="relative text-text-main group-hover:text-primary transition-colors">
                                        <ShoppingCart className="w-6 h-6" />
                                        {mounted && items.length > 0 && (
                                            <span className="absolute -top-2 -right-2 w-5 h-5 bg-primary text-white text-[10px] font-bold flex items-center justify-center rounded-full shadow-lg shadow-primary/20">
                                                {items.length}
                                            </span>
                                        )}
                                    </div>
                                    <div className="hidden xl:flex flex-col items-start gap-0.5 text-xs">
                                        <span className="font-bold text-text-main group-hover:text-primary transition-colors">سبد خرید</span>
                                        <span className="text-primary font-bold">{mounted ? subtotal.toLocaleString() : "0"} تومان</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Row */}
            {!isScrolled && (
                <div className="border-b border-gray-100 hidden md:block bg-white">
                    <div className="container mx-auto px-4">
                        <div className="flex items-center justify-between h-12">
                            <div className="flex items-center gap-1 h-full">
                                <div className="flex items-center gap-2 h-full px-4 border-l border-gray-100 cursor-pointer text-text-main hover:text-primary transition-colors group" onClick={() => setIsMobileMenuOpen(true)}>
                                    <Menu className="w-5 h-5 group-hover:scale-110 transition-transform" />
                                    <span className="font-bold text-sm">دسته‌بندی‌ها</span>
                                </div>

                                <nav className="flex items-center h-full pr-4 gap-8">
                                    <Link href="/" className="text-sm font-bold text-text-main hover:text-primary transition-all relative py-4 group">
                                        خانه
                                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
                                    </Link>
                                    <Link href="/shop" className="text-sm font-bold text-text-main hover:text-primary transition-all relative py-4 group">
                                        فروشگاه
                                        <ChevronDown className="w-3 h-3 inline-block mr-1 group-hover:rotate-180 transition-transform" />
                                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
                                    </Link>
                                    <Link href="/blog" className="text-sm font-bold text-text-main hover:text-primary transition-all relative py-4 group">
                                        مجله وودمارت
                                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
                                    </Link>
                                    <Link href="/contact" className="text-sm font-bold text-text-main hover:text-primary transition-all relative py-4 group">
                                        تماس با ما
                                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
                                    </Link>
                                </nav>
                            </div>

                            <Link href="/shop" className="flex items-center gap-2 text-primary font-bold text-sm bg-primary/5 px-4 py-1.5 rounded-full hover:bg-primary hover:text-white transition-all shadow-sm">
                                <Gift className="w-4 h-4 animate-pulse" />
                                ۵۰٪ تخفیف ویژه زمستانه
                            </Link>
                        </div>
                    </div>
                </div>
            )}

            {/* Mobile Menu */}
            <div className={`fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm transition-opacity duration-300 md:hidden ${isMobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"}`} onClick={() => setIsMobileMenuOpen(false)}></div>
            <div className={`fixed top-0 right-0 bottom-0 z-[70] w-3/4 max-w-sm bg-white shadow-2xl transition-transform duration-300 ease-out ${isMobileMenuOpen ? "translate-x-0" : "translate-x-full"}`}>
                <div className="p-4 flex items-center justify-between border-b border-gray-100 bg-primary/5">
                    <h2 className="text-lg font-bold text-text-main">منوی سایت</h2>
                    <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 hover:bg-white rounded-full transition-colors">
                        <X className="w-5 h-5 text-text-muted" />
                    </button>
                </div>
                <div className="flex flex-col h-full overflow-y-auto pb-20">
                    <div className="p-4 space-y-1">
                        {[
                            { label: "خانه", href: "/" },
                            { label: "فروشگاه", href: "/shop" },
                            { label: "مجله وودمارت", href: "/blog" },
                            { label: "تماس با ما", href: "/contact" },
                        ].map((item, i) => (
                            <Link
                                key={i}
                                href={item.href}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="block px-4 py-3 text-text-main font-bold hover:bg-gray-50 rounded-lg transition-colors border-b border-gray-50 last:border-0"
                            >
                                {item.label}
                            </Link>
                        ))}
                    </div>
                    <div className="p-4 mt-auto border-t border-gray-100">
                        {mounted && user ? (
                            <div className="space-y-2">
                                <div className="px-4 py-2 text-sm font-bold text-text-main">
                                    سلام، {user.user_metadata.full_name || user.email?.split('@')[0]}
                                </div>
                                <button onClick={handleSignOut} className="w-full flex items-center justify-center gap-2 bg-red-500 text-white py-3 rounded-xl font-bold">
                                    <LogOut className="w-5 h-5" />
                                    خروج از حساب
                                </button>
                            </div>
                        ) : (
                            <button onClick={() => { setIsMobileMenuOpen(false); toggleAuth(); }} className="w-full flex items-center justify-center gap-2 bg-primary text-white py-3 rounded-xl font-bold">
                                <User className="w-5 h-5" />
                                ورود / ثبت نام
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
}
