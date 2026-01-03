import React from "react";
import { client, productQuery, categoryQuery, brandQuery } from "@/lib/sanity";
import ShopClient from "@/components/ShopClient";

export const revalidate = 60;

export default async function ShopPage() {
    const [products, categories, brands] = await Promise.all([
        client.fetch(productQuery),
        client.fetch(categoryQuery),
        client.fetch(brandQuery)
    ]);

    return (
        <div className="container mx-auto px-4 py-8">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-4xl font-black text-text-main mb-3 border-r-8 border-primary pr-6">فروشگاه عطریات</h1>
                <p className="text-text-muted text-lg font-medium opacity-80">عطر مورد نظر خود را از میان برندهای معتبر جهانی انتخاب کنید</p>
            </div>

            <ShopClient initialProducts={products} categories={categories} brands={brands} />
        </div>
    );
}
