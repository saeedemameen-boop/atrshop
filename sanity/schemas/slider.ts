import { defineType, defineField } from 'sanity';

export default defineType({
    name: 'slider',
    title: 'اسلایدر',
    type: 'document',
    fields: [
        defineField({
            name: 'title',
            title: 'عنوان',
            type: 'string',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'subtitle',
            title: 'زیرعنوان',
            type: 'string',
        }),
        defineField({
            name: 'description',
            title: 'توضیحات',
            type: 'text',
            rows: 2,
        }),
        defineField({
            name: 'image',
            title: 'تصویر',
            type: 'image',
            options: { hotspot: true },
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'link',
            title: 'لینک',
            type: 'string',
        }),
        defineField({
            name: 'buttonText',
            title: 'متن دکمه',
            type: 'string',
            initialValue: 'خرید کنید',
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
