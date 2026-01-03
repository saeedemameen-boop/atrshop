"use client";

import React, { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { useToast } from "@/components/Toast";

export default function ContactPage() {
    const { showToast } = useToast();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        showToast("پیام شما با موفقیت ارسال شد", "success");
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="text-center mb-12">
                <h1 className="text-3xl font-bold text-text-main mb-2">تماس با ما</h1>
                <p className="text-text-muted">ما در خدمت شما هستیم</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Contact Info */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-white rounded-card shadow-soft p-6">
                        <div className="flex items-start gap-4">
                            <div className="bg-primary/10 p-3 rounded-full text-primary">
                                <MapPin className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="font-bold text-text-main mb-2">آدرس فروشگاه</h3>
                                <p className="text-text-muted text-sm leading-relaxed">
                                    تهران، میدان انقلاب، خیابان کارگر شمالی، پلاک ۱۲۳
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-card shadow-soft p-6">
                        <div className="flex items-start gap-4">
                            <div className="bg-primary/10 p-3 rounded-full text-primary">
                                <Phone className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="font-bold text-text-main mb-2">شماره تماس</h3>
                                <p className="text-text-muted text-sm" dir="ltr">021-1234-5678</p>
                                <p className="text-text-muted text-sm" dir="ltr">0912-345-6789</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-card shadow-soft p-6">
                        <div className="flex items-start gap-4">
                            <div className="bg-primary/10 p-3 rounded-full text-primary">
                                <Mail className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="font-bold text-text-main mb-2">ایمیل</h3>
                                <p className="text-text-muted text-sm">info@perfumeshop.ir</p>
                                <p className="text-text-muted text-sm">support@perfumeshop.ir</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-card shadow-soft p-6">
                        <div className="flex items-start gap-4">
                            <div className="bg-primary/10 p-3 rounded-full text-primary">
                                <Clock className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="font-bold text-text-main mb-2">ساعات کاری</h3>
                                <p className="text-text-muted text-sm">شنبه تا پنج‌شنبه: ۹ صبح تا ۹ شب</p>
                                <p className="text-text-muted text-sm">جمعه‌ها: ۱۰ صبح تا ۶ عصر</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Contact Form */}
                <div className="lg:col-span-2">
                    <form onSubmit={handleSubmit} className="bg-white rounded-card shadow-soft p-6 md:p-8">
                        <h2 className="text-xl font-bold text-text-main mb-6">فرم تماس</h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <input
                                type="text"
                                placeholder="نام و نام خانوادگی"
                                required
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:border-primary"
                            />
                            <input
                                type="email"
                                placeholder="ایمیل"
                                required
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:border-primary"
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <input
                                type="tel"
                                placeholder="شماره تماس"
                                value={formData.phone}
                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:border-primary"
                            />
                            <input
                                type="text"
                                placeholder="موضوع"
                                required
                                value={formData.subject}
                                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:border-primary"
                            />
                        </div>

                        <textarea
                            placeholder="پیام شما"
                            rows={6}
                            required
                            value={formData.message}
                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                            className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:border-primary resize-none mb-6"
                        ></textarea>

                        <button
                            type="submit"
                            className="bg-primary text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-primary/30 hover:bg-secondary transition-colors flex items-center gap-2"
                        >
                            <Send className="w-5 h-5" />
                            ارسال پیام
                        </button>
                    </form>

                    {/* Map Placeholder */}
                    <div className="mt-8 bg-gray-200 rounded-card h-64 flex items-center justify-center text-text-muted">
                        نقشه گوگل (محل فروشگاه)
                    </div>
                </div>
            </div>
        </div>
    );
}
