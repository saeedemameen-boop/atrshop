import { defineType, defineField } from 'sanity';

export default defineType({
    name: 'author',
    title: 'نویسنده',
    type: 'document',
    fields: [
        defineField({
            name: 'name',
            title: 'نام',
            type: 'string',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'image',
            title: 'تصویر',
            type: 'image',
            options: { hotspot: true },
        }),
        defineField({
            name: 'bio',
            title: 'بیوگرافی',
            type: 'text',
            rows: 2,
        }),
    ],
    preview: {
        select: {
            title: 'name',
            media: 'image',
        },
    },
});
