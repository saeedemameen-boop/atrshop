import { defineType, defineField } from 'sanity';

export default defineType({
    name: 'blogPost',
    title: 'مقاله',
    type: 'document',
    fields: [
        defineField({
            name: 'title',
            title: 'عنوان',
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
            name: 'excerpt',
            title: 'خلاصه',
            type: 'text',
            rows: 3,
        }),
        defineField({
            name: 'mainImage',
            title: 'تصویر اصلی',
            type: 'image',
            options: { hotspot: true },
        }),
        defineField({
            name: 'content',
            title: 'محتوا',
            type: 'array',
            of: [
                { type: 'block' },
                { type: 'image', options: { hotspot: true } },
            ],
        }),
        defineField({
            name: 'author',
            title: 'نویسنده',
            type: 'reference',
            to: [{ type: 'author' }],
        }),
        defineField({
            name: 'category',
            title: 'دسته‌بندی',
            type: 'reference',
            to: [{ type: 'blogCategory' }],
        }),
        defineField({
            name: 'publishedAt',
            title: 'تاریخ انتشار',
            type: 'datetime',
        }),
    ],
    preview: {
        select: {
            title: 'title',
            media: 'mainImage',
            author: 'author.name',
        },
        prepare({ title, media, author }) {
            return {
                title,
                media,
                subtitle: author ? `نویسنده: ${author}` : '',
            };
        },
    },
});
