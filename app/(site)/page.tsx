import HeroSlider from "@/components/HeroSlider";
import FeaturesRow from "@/components/FeaturesRow";
import FlashSaleSection from "@/components/FlashSaleSection";
import GenderBanners from "@/components/GenderBanners";
import BestSellerTabs from "@/components/BestSellerTabs";
import SpecialOfferSection from "@/components/SpecialOfferSection";
import BlogSection from "@/components/BlogSection";
import BrandsRow from "@/components/BrandsRow";
import GiftBanner from "@/components/GiftBanner";
import { client, sliderQuery, productQuery, brandQuery, blogPostQuery } from "@/lib/sanity";

export const revalidate = 60; // revalidate every 60 seconds

export default async function Home() {
    // Parallel fetching for better performance
    const [slides, products, brands, posts] = await Promise.all([
        client.fetch(sliderQuery),
        client.fetch(productQuery),
        client.fetch(brandQuery),
        client.fetch(blogPostQuery)
    ]);

    // Filtering for specific sections
    const flashSaleProducts = products.filter((p: any) => p.discountPrice && p.discountPrice > 0);
    const featuredProducts = products.filter((p: any) => p.isFeatured);

    return (
        <div className="flex flex-col gap-12 pb-12">
            <HeroSlider slides={slides} />
            <FeaturesRow />
            <FlashSaleSection products={flashSaleProducts.length > 0 ? flashSaleProducts : products.slice(0, 4)} />
            <GenderBanners />
            <BestSellerTabs products={products} />
            <SpecialOfferSection />
            <BlogSection posts={posts} />
            <BrandsRow brands={brands} />
            <GiftBanner />
        </div>
    );
}
