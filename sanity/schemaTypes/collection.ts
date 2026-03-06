import { defineType, defineField } from "sanity";

export default defineType({
    name: "collection",
    title: "Bộ sưu tập",
    type: "document",
    fields: [
        defineField({
            name: 'language',
            type: 'string',
            readOnly: true,
            hidden: true,
        }),
        defineField({
            name: "title",
            title: "Tên bộ sưu tập",
            type: "string",
            validation: (rule) => rule.required(),
        }),
        defineField({
            name: "slug",
            title: "Slug (Đường dẫn)",
            type: "slug",
            options: {
                source: "title",
            },
            validation: (rule) => rule.required(),
        }),
        defineField({
            name: "image",
            title: "Ảnh cover",
            type: "image",
            options: {
                hotspot: true,
            },
            validation: (rule) => rule.required(),
        }),
        defineField({
            name: 'subtitle',
            title: 'Mô tả ngắn',
            type: 'string',
            description: 'Dòng mô tả ngắn dưới tên bộ sưu tập',
        }),
    ],
})