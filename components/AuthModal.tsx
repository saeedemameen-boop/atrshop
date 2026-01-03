"use client";

import React, { useState } from "react";
import Link from "next/link";
import { X, Eye, EyeOff, Loader2 } from "lucide-react";
import { useUI } from "@/context/UIContext";
import { supabase } from "@/lib/supabase";
import { useToast } from "@/components/Toast";

export default function AuthModal() {
    const { isAuthOpen, toggleAuth } = useUI();
    const { addToast } = useToast();
    const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    // Form States
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [fullName, setFullName] = useState("");

    if (!isAuthOpen) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            if (activeTab === 'register') {
                const { error } = await supabase.auth.signUp({
                    email,
                    password,
                    options: {
                        data: {
                            full_name: fullName,
                        }
                    }
                });
                if (error) throw error;
                addToast("ثبت‌نام با موفقیت انجام شد. لطفاً ایمیل خود را تایید کنید.", "success");
                setActiveTab('login');
            } else {
                const { error } = await supabase.auth.signInWithPassword({
                    email,
                    password,
                });
                if (error) throw error;
                addToast("با موفقیت وارد شدید", "success");
                toggleAuth();
            }
        } catch (error: any) {
            addToast(error.message || "خطایی رخ داد", "error");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <div
                className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[80] transition-opacity"
                onClick={toggleAuth}
            ></div>

            <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-white rounded-2xl shadow-2xl z-[90] p-6 animate-scale-up">
                <button
                    onClick={toggleAuth}
                    className="absolute top-4 left-4 text-gray-400 hover:text-gray-600 transition-colors"
                >
                    <X className="w-5 h-5" />
                </button>

                <div className="text-center mb-8">
                    <h2 className="text-2xl font-bold text-text-main mb-2">خوش آمدید</h2>
                    <p className="text-text-muted text-sm">لطفا برای ادامه وارد حساب کاربری خود شوید</p>
                </div>

                {/* Tabs */}
                <div className="flex p-1 bg-gray-100 rounded-xl mb-8">
                    <button
                        className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'login' ? 'bg-white text-primary shadow-sm' : 'text-text-muted hover:text-text-main'}`}
                        onClick={() => setActiveTab('login')}
                    >
                        ورود
                    </button>
                    <button
                        className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'register' ? 'bg-white text-primary shadow-sm' : 'text-text-muted hover:text-text-main'}`}
                        onClick={() => setActiveTab('register')}
                    >
                        ثبت نام
                    </button>
                </div>

                {/* Forms */}
                <form onSubmit={handleSubmit} className="space-y-4">
                    {activeTab === 'register' && (
                        <input
                            type="text"
                            placeholder="نام و نام خانوادگی"
                            required
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors text-sm"
                        />
                    )}

                    <input
                        type="email"
                        placeholder="ایمیل شما"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors text-sm"
                    />

                    <div className="relative">
                        <input
                            type={showPassword ? "text" : "password"}
                            placeholder="رمز عبور"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors text-sm"
                        />
                        <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                    </div>

                    <div className="flex items-center justify-between text-xs text-text-muted">
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input type="checkbox" className="rounded text-primary focus:ring-primary" />
                            <span>{activeTab === 'login' ? 'مرا به خاطر بسپار' : 'قوانین را می‌پذیرم'}</span>
                        </label>
                        {activeTab === 'login' && <Link href="#" className="hover:text-primary">رمز عبور را فراموش کردید؟</Link>}
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-primary text-white py-3 rounded-xl font-bold hover:bg-secondary transition-colors shadow-lg shadow-primary/20 flex items-center justify-center gap-2 disabled:opacity-70"
                    >
                        {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                        {activeTab === 'login' ? 'ورود به حساب' : 'ثبت نام در سایت'}
                    </button>
                </form>
            </div>
        </>
    );
}
