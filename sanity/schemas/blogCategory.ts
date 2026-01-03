import { defineType, defineField } from 'sanity';

export default defineType({
    name: 'blogCategory',
    title: 'دسته‌بندی مقالات',
    type: 'document',
    fields: [
        defineField({
            name: 'title',
            title: 'نام',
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
        }),
    ],
    preview: {
        select: {
            title: 'title',
        },
    },
});
