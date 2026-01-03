import { defineType, defineField } from 'sanity';

export default defineType({
    name: 'brand',
    title: 'برند',
    type: 'document',
    fields: [
        defineField({
            name: 'title',
            title: 'نام برند',
            type: 'string',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'logo',
            title: 'لوگو',
            type: 'image',
            options: { hotspot: true },
        }),
    ],
    preview: {
        select: {
            title: 'title',
            media: 'logo',
        },
    },
});
