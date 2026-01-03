import { defineType, defineField } from 'sanity';

export default defineType({
    name: 'product',
    title: 'محصول',
    type: 'document',
    fields: [
        defineField({
            name: 'title',
            title: 'نام محصول',
            type: 'string',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'slug',
            title: 'آدرس URL',
            type: 'slug',
            options: {
                source: 'title',
                maxLength: 96,
            },
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'price',
            title: 'قیمت (تومان)',
            type: 'number',
            validation: (Rule) => Rule.required().positive(),
        }),
        defineField({
            name: 'discountPrice',
            title: 'قیمت با تخفیف (تومان)',
            type: 'number',
        }),
        defineField({
            name: 'category',
            title: 'دسته‌بندی',
            type: 'reference',
            to: [{ type: 'category' }],
        }),
        defineField({
            name: 'brand',
            title: 'برند',
            type: 'reference',
            to: [{ type: 'brand' }],
        }),
        defineField({
            name: 'description',
            title: 'توضیحات',
            type: 'text',
            rows: 4,
        }),
        defineField({
            name: 'specifications',
            title: 'مشخصات فنی',
            type: 'array',
            of: [
                {
                    type: 'object',
                    fields: [
                        { name: 'key', title: 'عنوان', type: 'string' },
                        { name: 'value', title: 'مقدار', type: 'string' },
                    ],
                },
            ],
        }),
        defineField({
            name: 'images',
            title: 'تصاویر',
            type: 'array',
            of: [{ type: 'image', options: { hotspot: true } }],
        }),
        defineField({
            name: 'isNew',
            title: 'محصول جدید',
            type: 'boolean',
            initialValue: false,
        }),
        defineField({
            name: 'isFeatured',
            title: 'محصول ویژه',
            type: 'boolean',
            initialValue: false,
        }),
        defineField({
            name: 'stock',
            title: 'موجودی',
            type: 'number',
            initialValue: 0,
        }),
    ],
    preview: {
        select: {
            title: 'title',
            media: 'images.0',
            price: 'price',
        },
        prepare({ title, media, price }) {
            return {
                title,
                media,
                subtitle: `${price?.toLocaleString()} تومان`,
            };
        },
    },
});
