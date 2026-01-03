import React from "react";
import { client, singleProductQuery, productQuery } from "@/lib/sanity";
import ProductDetailView from "@/components/ProductDetailView";
import { notFound } from "next/navigation";

export const revalidate = 60;

export default async function ProductDetailPage({ params }: { params: { slug: string } }) {
    const { slug } = params;

    // Fetch product data and related products
    const [product, allProducts] = await Promise.all([
        client.fetch(singleProductQuery, { slug }),
        client.fetch(productQuery)
    ]);

    if (!product) {
        notFound();
    }

    // Filter related products (same category, excluding current product)
    const relatedProducts = allProducts
        .filter((p: any) => p.category === product.category && p._id !== product._id)
        .slice(0, 5);

    return (
        <ProductDetailView
            product={product}
            relatedProducts={relatedProducts.length > 0 ? relatedProducts : allProducts.slice(0, 5).filter((p: any) => p._id !== product._id)}
        />
    );
}
