"use client";

import React, { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/lib/supabase";
import { useToast } from "@/components/Toast";
import { User, MapPin, Phone, Mail, Save, Loader2 } from "lucide-react";

export default function ProfilePage() {
    const { user, loading: authLoading } = useAuth();
    const { addToast } = useToast();
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(false);

    const [profile, setProfile] = useState({
        full_name: "",
        phone_number: "",
        address: "",
        city: "",
        postal_code: ""
    });

    useEffect(() => {
        if (user) {
            fetchProfile();
        } else if (!authLoading) {
            setLoading(false);
        }
    }, [user, authLoading]);

    const fetchProfile = async () => {
        try {
            const { data, error } = await supabase
                .from('profiles')
                .select('*')
                .eq('id', user?.id)
                .single();

            if (error) throw error;
            if (data) {
                setProfile({
                    full_name: data.full_name || "",
                    phone_number: data.phone_number || "",
                    address: data.address || "",
                    city: data.city || "",
                    postal_code: data.postal_code || ""
                });
            }
        } catch (error: any) {
            console.error("Error fetching profile:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        setUpdating(true);

        try {
            const { error } = await supabase
                .from('profiles')
                .update({
                    full_name: profile.full_name,
                    phone_number: profile.phone_number,
                    address: profile.address,
                    city: profile.city,
                    postal_code: profile.postal_code,
                    updated_at: new Date().toISOString()
                })
                .eq('id', user?.id);

            if (error) throw error;
            addToast("پروفایل با موفقیت بروزرسانی شد", "success");
        } catch (error: any) {
            addToast(error.message || "خطا در بروزرسانی", "error");
        } finally {
            setUpdating(false);
        }
    };

    if (authLoading || loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
        );
    }

    if (!user) {
        return (
            <div className="container mx-auto px-4 py-20 text-center">
                <h1 className="text-2xl font-bold mb-4">لطفاً برای مشاهده این صفحه وارد شوید</h1>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-3xl font-bold text-text-main mb-8 border-r-4 border-primary pr-4">پنل کاربری</h1>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Sidebar / Info */}
                    <div className="md:col-span-1">
                        <div className="bg-white rounded-2xl shadow-soft p-6 text-center">
                            <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                                <User className="w-12 h-12 text-primary" />
                            </div>
                            <h2 className="font-bold text-lg mb-1">{profile.full_name || "کاربر جدید"}</h2>
                            <p className="text-text-muted text-sm flex items-center justify-center gap-2 mb-6">
                                <Mail className="w-4 h-4" />
                                {user.email}
                            </p>

                            <div className="space-y-2 text-right">
                                <button className="w-full py-3 px-4 rounded-xl bg-primary/5 text-primary font-bold text-sm text-right flex items-center gap-3">
                                    <User className="w-4 h-4" />
                                    اطلاعات کاربری
                                </button>
                                <button className="w-full py-3 px-4 rounded-xl text-text-muted hover:bg-gray-50 font-bold text-sm text-right flex items-center gap-3">
                                    <MapPin className="w-4 h-4" />
                                    آدرس‌ها
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Main Form */}
                    <div className="md:col-span-2">
                        <div className="bg-white rounded-2xl shadow-soft p-8">
                            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                                <User className="w-5 h-5 text-primary" />
                                ویرایش اطلاعات شخصی
                            </h3>

                            <form onSubmit={handleUpdate} className="space-y-6">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-text-muted">نام و نام خانوادگی</label>
                                        <input
                                            type="text"
                                            value={profile.full_name}
                                            onChange={(e) => setProfile({ ...profile, full_name: e.target.value })}
                                            className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/10 transition-all"
                                            placeholder="نام خود را وارد کنید"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-text-muted">شماره موبایل</label>
                                        <div className="relative">
                                            <input
                                                type="text"
                                                value={profile.phone_number}
                                                onChange={(e) => setProfile({ ...profile, phone_number: e.target.value })}
                                                className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/10 transition-all text-left"
                                                placeholder="0912*******"
                                            />
                                            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-text-muted">شهر</label>
                                        <input
                                            type="text"
                                            value={profile.city}
                                            onChange={(e) => setProfile({ ...profile, city: e.target.value })}
                                            className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/10 transition-all"
                                            placeholder="مثال: تهران"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-text-muted">کد پستی</label>
                                        <input
                                            type="text"
                                            value={profile.postal_code}
                                            onChange={(e) => setProfile({ ...profile, postal_code: e.target.value })}
                                            className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/10 transition-all"
                                            placeholder="10 رقم"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-text-muted">نشانی پستی (آدرس کامل)</label>
                                    <textarea
                                        rows={3}
                                        value={profile.address}
                                        onChange={(e) => setProfile({ ...profile, address: e.target.value })}
                                        className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/10 transition-all"
                                        placeholder="خیابان، کوچه، پلاک..."
                                    />
                                </div>

                                <div className="pt-4 border-t border-gray-50 flex justify-end">
                                    <button
                                        type="submit"
                                        disabled={updating}
                                        className="bg-primary text-white px-8 py-3 rounded-xl font-bold hover:bg-secondary transition-all shadow-lg shadow-primary/20 flex items-center gap-2 disabled:opacity-70"
                                    >
                                        {updating ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
                                        ذخیره تغییرات
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
