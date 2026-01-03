import { createClient } from 'next-sanity';
import imageUrlBuilder from '@sanity/image-url';
import { SanityImageSource } from '@sanity/image-url/lib/types/types';

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '4rwd2mfv';
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
export const apiVersion = '2024-01-01';

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true, // set to false for fresh data
});

// Image URL builder
const builder = imageUrlBuilder(client);

export function urlFor(source: SanityImageSource) {
  return builder.image(source);
}

// GROQ Queries
export const productQuery = `*[_type == "product"] | order(_createdAt desc) {
  _id,
  title,
  slug,
  price,
  discountPrice,
  "category": category->title,
  "categorySlug": category->slug.current,
  "brand": brand->title,
  description,
  images,
  isNew,
  isFeatured,
  stock
}`;

export const categoryQuery = `*[_type == "category"] | order(order asc) {
  _id,
  title,
  slug,
  image,
  description
}`;

export const brandQuery = `*[_type == "brand"] | order(title asc) {
  _id,
  title,
  logo
}`;

export const sliderQuery = `*[_type == "slider"] | order(order asc) {
  _id,
  title,
  subtitle,
  description,
  image,
  link,
  buttonText
}`;

export const blogPostQuery = `*[_type == "blogPost"] | order(publishedAt desc) {
  _id,
  title,
  slug,
  excerpt,
  mainImage,
  publishedAt,
  "author": author->name,
  "category": category->title
}`;

// Single product query
export const singleProductQuery = `*[_type == "product" && slug.current == $slug][0] {
  _id,
  title,
  slug,
  price,
  discountPrice,
  "category": category->title,
  "categorySlug": category->slug.current,
  "brand": brand->title,
  description,
  specifications,
  images,
  isNew,
  isFeatured,
  stock,
  sizes,
  details
}`;

// Single blog post query
export const singleBlogPostQuery = `*[_type == "blogPost" && slug.current == $slug][0] {
  _id,
  title,
  slug,
  excerpt,
  mainImage,
  content,
  publishedAt,
  "author": author->name,
  "authorImage": author->image,
  "category": category->title
}`;

// Search query
export const searchQuery = `*[_type == "product" && (title match $term || description match $term || category->title match $term)] {
  _id,
  title,
  slug,
  price,
  discountPrice,
  images,
  isNew
}`;
