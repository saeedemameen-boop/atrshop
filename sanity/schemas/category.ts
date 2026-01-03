import { defineType, defineField } from 'sanity';

export default defineType({
    name: 'category',
    title: 'دسته‌بندی',
    type: 'document',
    fields: [
        defineField({
            name: 'title',
            title: 'نام دسته‌بندی',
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
            name: 'image',
            title: 'تصویر',
            type: 'image',
            options: { hotspot: true },
        }),
        defineField({
            name: 'description',
            title: 'توضیحات',
            type: 'text',
            rows: 2,
        }),
        defineField({
            name: 'order',
            title: 'ترتیب نمایش',
            type: 'number',
            initialValue: 0,
        }),
    ],
    preview: {
        select: {
            title: 'title',
            media: 'image',
        },
    },
});
