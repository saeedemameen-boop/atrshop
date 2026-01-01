"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Search, Heart, ShoppingCart, User, Menu, X, Home, Store } from "lucide-react";

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    // Handle scroll effect
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            <header
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out ${isScrolled
                        ? "bg-white/90 backdrop-blur-md shadow-soft py-2"
                        : "bg-white border-b border-gray-100 py-4"
                    }`}
            >
                <div className="container mx-auto px-4">
                    <div className="flex items-center justify-between h-16">
                        {/* Right: Logo */}
                        <div className="flex items-center gap-2">
                            <Link href="/" className="flex flex-col items-start">
                                <h1 className="text-2xl font-bold text-text-main">عطر و ادکلن</h1>
                                <span className="text-xs text-text-muted">فروشگاه تخصصی عطر</span>
                            </Link>
                        </div>

                        {/* Center: Desktop Menu */}
                        <nav className="hidden md:flex items-center gap-8">
                            {["صفحه اصلی", "فروشگاه", "وبلاگ", "تماس با ما"].map((item) => (
                                <Link
                                    key={item}
                                    href="#"
                                    className="group relative text-text-main hover:text-primary transition-colors font-medium text-sm"
                                >
                                    {item}
                                    <span className="absolute bottom-[-4px] right-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
                                </Link>
                            ))}
                        </nav>

                        {/* Left: Icons (Desktop) / Hamburger (Mobile) */}
                        <div className="flex items-center gap-4">
                            {/* Mobile Toggle */}
                            <button
                                className="md:hidden p-2 text-text-main"
                                onClick={() => setIsMobileMenuOpen(true)}
                            >
                                <Menu className="w-6 h-6" />
                            </button>

                            <div className="hidden md:flex items-center gap-3">
                                <button className="p-2 rounded-full hover:bg-gray-100 transition-transform hover:scale-105">
                                    <Search className="w-5 h-5 text-text-main" />
                                </button>
                                <button className="p-2 rounded-full hover:bg-gray-100 transition-transform hover:scale-105">
                                    <Heart className="w-5 h-5 text-text-main" />
                                </button>
                                <button className="relative p-2 rounded-full hover:bg-gray-100 transition-transform hover:scale-105">
                                    <ShoppingCart className="w-5 h-5 text-text-main" />
                                    <span className="absolute top-0 right-0 w-4 h-4 bg-primary text-white text-[10px] flex items-center justify-center rounded-full">
                                        2
                                    </span>
                                </button>
                                <button className="p-2 rounded-full hover:bg-gray-100 transition-transform hover:scale-105">
                                    <User className="w-5 h-5 text-text-main" />
                                </button>
                            </div>
                            {/* Mobile Cart Icon (Always visible or just on desktop? Prompt says cart on right for mobile header, but let's stick to standard) */}
                            <button className="md:hidden relative p-2 text-text-main">
                                <ShoppingCart className="w-6 h-6" />
                                <span className="absolute top-0 right-0 w-4 h-4 bg-primary text-white text-[10px] flex items-center justify-center rounded-full">
                                    2
                                </span>
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Mobile Menu Overlay */}
            <div
                className={`fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm transition-opacity duration-300 md:hidden ${isMobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"
                    }`}
                onClick={() => setIsMobileMenuOpen(false)}
            ></div>

            {/* Mobile Menu Sidebar */}
            <div
                className={`fixed top-0 right-0 bottom-0 z-[70] w-3/4 max-w-sm bg-white shadow-2xl transition-transform duration-300 ease-out md:hidden ${isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
                    }`}
            >
                <div className="p-4 flex items-center justify-between border-b border-gray-100">
                    <h2 className="text-lg font-bold">منوی سایت</h2>
                    <button onClick={() => setIsMobileMenuOpen(false)}>
                        <X className="w-6 h-6 text-text-muted" />
                    </button>
                </div>
                <div className="p-4 flex flex-col gap-4">
                    {["صفحه اصلی", "فروشگاه", "وبلاگ", "تماس با ما"].map((item) => (
                        <Link
                            key={item}
                            href="#"
                            className="text-text-main text-lg font-medium hover:text-primary transition-colors"
                        >
                            {item}
                        </Link>
                    ))}
                </div>
            </div>

            {/* Mobile Bottom Navigation */}
            <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-40 px-6 py-2 flex items-center justify-between shadow-[0_-4px_20px_-5px_rgba(0,0,0,0.1)]">
                <Link href="#" className="flex flex-col items-center gap-1 text-text-muted hover:text-primary">
                    <Store className="w-6 h-6" />
                    <span className="text-[10px]">فروشگاه</span>
                </Link>
                <Link href="#" className="flex flex-col items-center gap-1 text-text-muted hover:text-primary">
                    <Heart className="w-6 h-6" />
                    <span className="text-[10px]">علاقه‌مندی</span>
                </Link>
                <Link href="#" className="flex flex-col items-center gap-1 text-text-muted hover:text-primary">
                    <ShoppingCart className="w-6 h-6" />
                    <span className="text-[10px]">سبد خرید</span>
                </Link>
                <Link href="#" className="flex flex-col items-center gap-1 text-text-muted hover:text-primary">
                    <User className="w-6 h-6" />
                    <span className="text-[10px]">آیکون</span>
                </Link>
            </div>
        </>
    );
}
